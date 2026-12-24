import React, { useEffect, useId, useRef, useState } from "react";
import {
  useClickOutside,
  useEscapeKey,
  useUiMessages,
  type UiMessages,
} from "@rubenpazch/shared";
import { ChevronIcon, HomeIcon } from "@rubenpazch/icons";
import styles from "./Breadcrumbs.module.css";

/** Un nivel de `Breadcrumbs`. */
export interface BreadcrumbItem {
  /** Texto del nivel (también es su `title` cuando se corta con «…»). */
  label: string;
  /**
   * Enlace del nivel. Sin `href` se muestra como texto, sin navegar (p. ej. un registro que
   * todavía no se puede abrir). En el último (página actual) se ignora.
   */
  href?: string;
}

export interface BreadcrumbsProps {
  /** Niveles de la ruta: el primero es el inicio y el último la página actual. */
  items: BreadcrumbItem[];
  /** Componente de enlace (p. ej. Link de Next.js o de React Router); recibe `href`. Por defecto <a>. */
  linkComponent?: React.ElementType;
  /** Icono del inicio en el teléfono, donde el primer nivel muestra solo el icono. Por defecto una casa. */
  homeIcon?: React.ReactNode;
  /**
   * En el teléfono (< 768 px), deja la ruta en una línea y pliega los niveles del medio en «…».
   * Con `false` se muestra la ruta completa también en el teléfono.
   */
  collapse?: boolean;
  /** Clase extra para márgenes o posición. */
  className?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["breadcrumbs"]>;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

const Separator = () => (
  <span className={styles.separator} aria-hidden="true">
    <ChevronIcon size="sm" />
  </span>
);

const DotsIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <circle cx="4.5" cy="10" r="1.5" />
    <circle cx="10" cy="10" r="1.5" />
    <circle cx="15.5" cy="10" r="1.5" />
  </svg>
);

/**
 * Migas de pan (`nav` + `ol`): Inicio › Pacientes › María › Receta #218. La página actual lleva
 * `aria-current="page"` y no es enlace. En tablet y escritorio se ve la ruta completa; en el
 * teléfono, una sola línea: casa › «…» › padre › actual, con los niveles del medio en un menú.
 * No se muestra si solo hay un nivel.
 */
export default function Breadcrumbs({
  items,
  linkComponent: Link = "a",
  homeIcon,
  collapse = true,
  className,
  labels,
}: BreadcrumbsProps) {
  const t = useUiMessages("breadcrumbs", labels);
  const menuId = useId();
  const moreRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuItemRefs = useRef<Array<HTMLElement | null>>([]);

  const last = items.length - 1;
  const home = items[0];
  const current = items[last];
  const parent = items.length > 2 ? items[last - 1] : undefined;
  const hidden = items.slice(1, -2);
  const hiddenKey = hidden
    .map((i) => `${i.label}\u0000${i.href}`)
    .join("\u0001");
  // El menú queda abierto solo para los niveles con que se abrió: si la app cambia items al
  // navegar (sin desmontar las migas), se cierra solo.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === hiddenKey;
  const setOpen = (value: boolean) => setOpenFor(value ? hiddenKey : null);

  const close = (focusTrigger = true) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  };
  useClickOutside(moreRef, () => setOpen(false), open);
  useEscapeKey(() => close(), open);

  useEffect(() => {
    if (open) menuItemRefs.current[0]?.focus();
  }, [open]);

  if (items.length < 2) return null;

  const onMenuKey = (e: React.KeyboardEvent, i: number) => {
    const n = hidden.length;
    let target: number | undefined;
    if (e.key === "ArrowDown") target = (i + 1) % n;
    else if (e.key === "ArrowUp") target = (i - 1 + n) % n;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = n - 1;
    else if (e.key === "Tab") setOpen(false);
    if (target !== undefined) {
      e.preventDefault();
      menuItemRefs.current[target]?.focus();
    }
  };

  // En el teléfono el texto se corta con «…»: el title deja leerlo completo.
  const crumb = (item: BreadcrumbItem, truncate = false) =>
    item.href ? (
      <Link
        href={item.href}
        className={cx(styles.link, truncate && styles.truncate)}
        title={truncate ? item.label : undefined}
      >
        {item.label}
      </Link>
    ) : (
      <span
        className={cx(styles.text, truncate && styles.truncate)}
        title={truncate ? item.label : undefined}
      >
        {item.label}
      </span>
    );

  const currentCrumb = (truncate = false) => (
    <span
      className={cx(styles.current, truncate && styles.truncate)}
      aria-current="page"
      title={truncate ? current.label : undefined}
    >
      {current.label}
    </span>
  );

  const full = (
    <ol
      className={cx(styles.list, styles.full, collapse && styles.hideOnPhone)}
      data-variant="full"
    >
      {items.map((item, i) => (
        <li key={i} className={styles.item}>
          {i > 0 && <Separator />}
          {i === last ? currentCrumb() : crumb(item)}
        </li>
      ))}
    </ol>
  );

  if (!collapse)
    return (
      <nav aria-label={t.navigation} className={cx(styles.root, className)}>
        {full}
      </nav>
    );

  const homeContent = (
    <>
      <span className={styles.homeIcon} aria-hidden="true">
        {homeIcon ?? <HomeIcon size="sm" />}
      </span>
      <span className={styles.srOnly}>{home.label}</span>
    </>
  );

  const compact = (
    <ol className={cx(styles.list, styles.compact)} data-variant="compact">
      <li className={styles.fixed}>
        {home.href ? (
          <Link href={home.href} className={styles.home} title={home.label}>
            {homeContent}
          </Link>
        ) : (
          <span className={cx(styles.home, styles.homeText)} title={home.label}>
            {homeContent}
          </span>
        )}
      </li>
      {hidden.length > 0 && (
        <li ref={moreRef} className={styles.fixed}>
          <Separator />
          <button
            ref={triggerRef}
            type="button"
            className={styles.moreButton}
            aria-label={t.showMore}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={open ? menuId : undefined}
            onClick={() => (open ? close(false) : setOpen(true))}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setOpen(true);
              }
            }}
          >
            <DotsIcon />
          </button>
          {open && (
            <div id={menuId} role="menu" className={styles.menu}>
              {hidden.map((item, i) => {
                const common = {
                  ref: (el: HTMLElement | null) => {
                    menuItemRefs.current[i] = el;
                  },
                  role: "menuitem",
                  tabIndex: -1,
                  title: item.label,
                  onKeyDown: (e: React.KeyboardEvent) => onMenuKey(e, i),
                };
                return item.href ? (
                  <Link
                    key={i}
                    href={item.href}
                    className={cx(styles.menuItem, styles.menuLink)}
                    onClick={() => close(false)}
                    {...common}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    key={i}
                    className={cx(styles.menuItem, styles.menuText)}
                    aria-disabled="true"
                    {...common}
                  >
                    {item.label}
                  </span>
                );
              })}
            </div>
          )}
        </li>
      )}
      {parent && (
        <li className={styles.parent}>
          <Separator />
          {crumb(parent, true)}
        </li>
      )}
      <li className={styles.last}>
        <Separator />
        {currentCrumb(true)}
      </li>
    </ol>
  );

  return (
    <nav aria-label={t.navigation} className={cx(styles.root, className)}>
      {full}
      {compact}
    </nav>
  );
}
