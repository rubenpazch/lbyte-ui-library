import React, { useEffect, useId, useRef, useState } from "react";
import {
  useEscapeKey,
  useFocusTrap,
  useLockBodyScroll,
  useUiMessages,
} from "@rubenpazch/shared";
import styles from "./Sidebar.module.css";

/** Una opción del menú de `Sidebar` o `AppShell`. */
export interface SidebarItem {
  /** Texto de la opción. */
  label: string;
  /** Enlace. Si coincide con `currentPath` la opción se marca activa. */
  href?: string;
  /** Icono (recomendado: en modo colapsado solo se ve el icono). */
  icon?: React.ReactNode;
  /** Fuerza el estado activo. */
  active?: boolean;
  /** Insignia a la derecha: "3", "Nuevo". */
  badge?: React.ReactNode;
  /** Acción en lugar de enlace. */
  onClick?: () => void;
  /**
   * Subopciones (un nivel). El grupo se abre solo si una subopción está activa. Nunca hay dos
   * abiertos: abrir uno cierra el anterior.
   */
  children?: SidebarItem[];
}

/** Un grupo de opciones del menú. */
export interface SidebarSection {
  /** Título de la sección ("Gestión"). Se oculta en modo colapsado. */
  title?: string;
  /** Opciones de la sección, en orden. */
  items: SidebarItem[];
}

/** Textos de `Sidebar`. */
export interface SidebarLabels {
  collapse: string;
  expand: string;
  close: string;
  navigation: string;
  /** Botón de SidebarUser. */
  signOut: string;
}

/** Lo que el pie necesita saber para acomodarse. */
export interface SidebarFooterState {
  /**
   * La barra se ve colapsada (solo iconos). En el celular el cajón siempre se abre ancho,
   * así que ahí es `false` aunque la preferencia guardada sea colapsada.
   */
  collapsed: boolean;
}

/** Fondo de la barra: el de la página, con un tinte del color o del color entero. */
export type SidebarTone = "default" | "subtle" | "solid";

export interface SidebarProps {
  /** Secciones del menú. */
  sections: SidebarSection[];
  /**
   * Secciones al fondo de la barra, separadas por una línea y siempre a la vista: las opciones de
   * la persona (Configuración, Ayuda). Se ven y se marcan igual que `sections`, y forman un solo
   * grupo con el pie (`footer`), sin línea entre los dos.
   */
  bottomSections?: SidebarSection[];
  /** Ruta actual (p. ej. usePathname() de Next) para marcar la opción activa. */
  currentPath?: string;
  /** Logo o nombre de la app arriba. */
  brand?: React.ReactNode;
  /** Versión compacta del logo para el modo colapsado (por defecto se oculta `brand`). */
  brandCollapsed?: React.ReactNode;
  /**
   * Contenido al pie: usuario, "Cerrar sesión". Si es una función, recibe `{ collapsed }` para
   * mostrar una versión compacta con la barra colapsada (p. ej. `SidebarUser`):
   * `footer={({ collapsed }) => <SidebarUser name="Ana" collapsed={collapsed} />}`.
   */
  footer?: React.ReactNode | ((state: SidebarFooterState) => React.ReactNode);
  /** Colapsado (controlado). */
  collapsed?: boolean;
  /** Colapsado inicial (no controlado). */
  defaultCollapsed?: boolean;
  /** Al colapsar o expandir. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Muestra el botón para colapsar (por defecto sí). */
  collapsible?: boolean;
  /**
   * Dónde va el botón para colapsar: `bottom` (por defecto), al pie junto al usuario; `top`, arriba
   * junto al logo, donde se busca primero y lejos de "Cerrar sesión". Con la barra colapsada, en
   * `top` queda a la altura del logo compacto, sobre el borde de la barra.
   */
  collapsePosition?: "top" | "bottom";
  /** Clave de localStorage para recordar si estaba colapsado. */
  storageKey?: string;
  /** Abierto en móvil (lo controla el botón ☰ de AppShell o de tu cabecera). */
  mobileOpen?: boolean;
  /** Al cerrar en móvil (Escape, fondo, elegir una opción). */
  onMobileOpenChange?: (open: boolean) => void;
  /** Componente de enlace (Link de Next.js). Por defecto <a>. */
  linkComponent?: React.ElementType;
  /**
   * Fondo de la barra: `default`, el de la página; `subtle`, con un tinte de `toneColor`, para
   * tenerla a la vista todo el día; `solid`, de ese color entero. Textos, iconos, opción activa y
   * pie se ajustan solos.
   */
  tone?: SidebarTone;
  /**
   * Color para `tone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro. En `solid`
   * el texto es blanco si contrasta al menos 3:1 con él, y oscuro si no. Con el tema oscuro, el
   * color se apaga solo hacia el de la página y el texto es siempre claro.
   */
  toneColor?: string;
  /** Textos accesibles. */
  labels?: Partial<SidebarLabels>;
  /** Clase extra. */
  className?: string;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/** Whether dark text is needed over a colour: white does not reach 3:1 (WCAG) on it. */
const needsDarkText = (color?: string) => {
  if (!color || !/^#[0-9a-f]{6}$/i.test(color)) return false;
  const [r, g, b] = [1, 3, 5].map((at) => {
    const channel = parseInt(color.slice(at, at + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) < 3;
};

/**
 * Lo que pinta un fondo como el de la barra lateral (`tone`, `toneColor`): para que otra navegación
 * del mismo panel, como BottomNavigation, se vea igual. Su fondo es `var(--sb-fill)`.
 */
export const sidebarToneProps = (
  tone: SidebarTone = "default",
  toneColor?: string,
) => ({
  className: cx(
    tone !== "default" && styles[tone],
    tone === "solid" && needsDarkText(toneColor) && styles.darkText,
  ),
  style:
    tone !== "default" && toneColor
      ? ({ "--sb-tone": toneColor } as React.CSSProperties)
      : undefined,
  "data-tone": tone,
});

const isActive = (item: SidebarItem, path?: string): boolean =>
  item.active ??
  Boolean(
    path &&
    item.href &&
    (path === item.href ||
      (item.href !== "/" &&
        item.href !== "#/" &&
        path.startsWith(
          item.href.endsWith("/") ? item.href : `${item.href}/`,
        ))),
  );
const hasActiveChild = (item: SidebarItem, path?: string) =>
  (item.children ?? []).some((c) => isActive(c, path));

const Chevron = ({ open }: { open: boolean }) => (
  <svg
    className={cx(styles.chevron, open && styles.chevronOpen)}
    viewBox="0 0 20 20"
    fill="currentColor"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.17 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
      clipRule="evenodd"
    />
  </svg>
);

/**
 * Barra de navegación vertical: secciones, subniveles, insignias y estado activo. En escritorio
 * se colapsa a iconos (y lo recuerda); en móvil es un cajón con foco retenido y Escape.
 */
export default function Sidebar({
  sections,
  bottomSections,
  currentPath,
  brand,
  brandCollapsed,
  footer,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  collapsible = true,
  collapsePosition = "bottom",
  storageKey,
  mobileOpen = false,
  onMobileOpenChange,
  linkComponent: Link = "a",
  tone = "default",
  toneColor,
  labels,
  className,
}: SidebarProps) {
  const text: SidebarLabels = useUiMessages("sidebar", labels);
  const baseId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const controlled = collapsedProp !== undefined;
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const collapsed = controlled ? collapsedProp : internalCollapsed;

  // Preferencia recordada (solo en el navegador, después del primer render: seguro con SSR).
  useEffect(() => {
    if (controlled || !storageKey) return;
    try {
      const saved = window.localStorage.getItem(storageKey);
      // Se lee tras montar a propósito: en SSR no hay localStorage y leerlo en el
      // primer render provocaría un desajuste de hidratación.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved !== null) setInternalCollapsed(saved === "1");
    } catch {
      /* almacenamiento no disponible */
    }
  }, [controlled, storageKey]);

  const setCollapsed = (v: boolean) => {
    if (!controlled) setInternalCollapsed(v);
    onCollapsedChange?.(v);
    if (storageKey) {
      try {
        window.localStorage.setItem(storageKey, v ? "1" : "0");
      } catch {
        /* almacenamiento no disponible */
      }
    }
  };

  const groupKey = (s: string, i: number) => `${s}-${i}`;
  const bottomId = (s: number) => `abajo-${s}`;
  // The group of the current page
  const activeGroup =
    [
      ...sections.map((section, s) => ({ section, id: `${s}` })),
      ...(bottomSections ?? []).map((section, s) => ({
        section,
        id: bottomId(s),
      })),
    ]
      .flatMap(({ section, id }) =>
        section.items.map((item, i) => ({ item, key: groupKey(id, i) })),
      )
      .find(({ item }) => hasActiveChild(item, currentPath))?.key ?? null;
  // One group open at a time: opening another closes it, and so does going to a page of another
  // group. A page outside every group leaves the menu as it is.
  const [openGroup, setOpenGroup] = useState(activeGroup);
  const [followed, setFollowed] = useState(activeGroup);
  if (activeGroup !== followed) {
    setFollowed(activeGroup);
    if (activeGroup) setOpenGroup(activeGroup);
  }

  const closeMobile = () => onMobileOpenChange?.(false);
  const toneProps = sidebarToneProps(tone, toneColor);
  useEscapeKey(closeMobile, mobileOpen);
  useFocusTrap(panelRef, mobileOpen);
  useLockBodyScroll(mobileOpen);

  const renderLink = (item: SidebarItem, nested: boolean) => {
    const active = isActive(item, currentPath);
    const content = (
      <>
        {item.icon && (
          <span className={styles.icon} aria-hidden="true">
            {item.icon}
          </span>
        )}
        {!item.icon && !nested && (
          <span className={styles.iconPlaceholder} aria-hidden="true">
            {item.label.charAt(0)}
          </span>
        )}
        <span className={styles.label}>{item.label}</span>
        {item.badge !== undefined && item.badge !== null && (
          <span className={styles.badge}>{item.badge}</span>
        )}
      </>
    );
    const common = {
      className: cx(
        styles.link,
        nested && styles.nested,
        active && styles.active,
      ),
      "aria-current": active ? ("page" as const) : undefined,
      title: collapsed && !nested ? item.label : undefined,
      onClick: () => {
        item.onClick?.();
        closeMobile();
      },
    };
    return item.href ? (
      <Link href={item.href} {...common}>
        {content}
      </Link>
    ) : (
      <button type="button" {...common}>
        {content}
      </button>
    );
  };

  // One section of the menu; `id` keeps the keys of the top and bottom apart
  const renderSection = (section: SidebarSection, id: string) => (
    <div key={id} className={styles.section}>
      {section.title && (
        <p className={styles.sectionTitle} id={`${baseId}-sec-${id}`}>
          {section.title}
        </p>
      )}
      <ul
        className={styles.list}
        aria-labelledby={section.title ? `${baseId}-sec-${id}` : undefined}
      >
        {section.items.map((item, i) => {
          if (!item.children?.length)
            return <li key={i}>{renderLink(item, false)}</li>;
          const key = groupKey(id, i);
          const open = openGroup === key && !collapsed;
          const listId = `${baseId}-grupo-${key}`;
          const childActive = hasActiveChild(item, currentPath);
          return (
            <li key={i}>
              <button
                type="button"
                className={cx(styles.link, childActive && styles.activeParent)}
                aria-expanded={open}
                aria-controls={listId}
                title={collapsed ? item.label : undefined}
                onClick={() => {
                  if (collapsed) {
                    setCollapsed(false);
                    setOpenGroup(key);
                  } else {
                    setOpenGroup(open ? null : key);
                  }
                }}
              >
                {item.icon ? (
                  <span className={styles.icon} aria-hidden="true">
                    {item.icon}
                  </span>
                ) : (
                  <span className={styles.iconPlaceholder} aria-hidden="true">
                    {item.label.charAt(0)}
                  </span>
                )}
                <span className={styles.label}>{item.label}</span>
                <Chevron open={open} />
              </button>
              {open && (
                <ul id={listId} className={styles.sublist}>
                  {item.children.map((child, c) => (
                    <li key={c}>{renderLink(child, true)}</li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );

  const collapseButton = collapsible && (
    <button
      type="button"
      className={cx(styles.iconButton, styles.collapseButton)}
      onClick={() => setCollapsed(!collapsed)}
      aria-label={collapsed ? text.expand : text.collapse}
      aria-expanded={!collapsed}
    >
      <svg
        className={cx(styles.collapseIcon, collapsed && styles.flip)}
        viewBox="0 0 20 20"
        fill="currentColor"
        width="18"
        height="18"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M15.79 14.77a.75.75 0 0 1-1.06.02l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 1 1 1.04 1.08L11.832 10l3.938 3.71a.75.75 0 0 1 .02 1.06Zm-6 0a.75.75 0 0 1-1.06.02l-4.5-4.25a.75.75 0 0 1 0-1.08l4.5-4.25a.75.75 0 1 1 1.04 1.08L5.832 10l3.938 3.71a.75.75 0 0 1 .02 1.06Z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  );
  const collapseOnTop = collapsePosition === "top";

  return (
    <>
      {mobileOpen && (
        <div
          className={styles.backdrop}
          onClick={closeMobile}
          data-testid="sidebar-backdrop"
        />
      )}
      <aside
        ref={panelRef}
        className={cx(
          styles.sidebar,
          collapsed && styles.collapsed,
          mobileOpen && styles.mobileOpen,
          toneProps.className,
          className,
        )}
        style={toneProps.style}
        data-tone={tone}
        data-collapsed={collapsed}
      >
        <div
          className={cx(styles.top, collapseOnTop && styles.topWithCollapse)}
        >
          {brand && (
            <div className={styles.brand}>
              {collapsed ? (brandCollapsed ?? null) : brand}
            </div>
          )}
          {mobileOpen && (
            <button
              type="button"
              className={cx(styles.iconButton, styles.closeMobile)}
              onClick={closeMobile}
              aria-label={text.close}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                width="18"
                height="18"
                aria-hidden="true"
              >
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
              </svg>
            </button>
          )}
          {collapseOnTop && collapseButton}
        </div>

        <nav className={styles.nav} aria-label={text.navigation}>
          <div className={styles.navMain}>
            {sections.map((section, s) => renderSection(section, `${s}`))}
          </div>
          {bottomSections && bottomSections.length > 0 && (
            <div className={styles.navBottom} data-testid="sidebar-bottom">
              {bottomSections.map((section, s) =>
                renderSection(section, bottomId(s)),
              )}
            </div>
          )}
        </nav>

        {(footer || (collapsible && !collapseOnTop)) && (
          <div
            className={cx(
              styles.bottom,
              Boolean(footer && bottomSections?.length) && styles.joined,
            )}
          >
            {footer && (
              <div className={styles.footer}>
                {typeof footer === "function"
                  ? footer({ collapsed: collapsed && !mobileOpen })
                  : footer}
              </div>
            )}
            {!collapseOnTop && collapseButton}
          </div>
        )}
      </aside>
    </>
  );
}
