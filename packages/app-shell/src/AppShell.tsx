import React, { useId, useState } from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import Sidebar from "@rubenpazch/sidebar";
import type { SidebarProps } from "@rubenpazch/sidebar";
import BottomNavigation from "@rubenpazch/bottom-navigation";
import type { BottomNavigationItem } from "@rubenpazch/bottom-navigation";
import { ToastProvider, ToastRegion } from "@rubenpazch/toast";
import styles from "./AppShell.module.css";

export interface AppShellProps extends Pick<
  SidebarProps,
  | "sections"
  | "bottomSections"
  | "currentPath"
  | "brand"
  | "brandCollapsed"
  | "linkComponent"
  | "storageKey"
  | "defaultCollapsed"
  | "collapsed"
  | "onCollapsedChange"
  | "collapsePosition"
> {
  /**
   * Contenido al pie de la barra lateral (usuario, "Cerrar sesión"). Si es una función, recibe
   * `{ collapsed }` para acomodarse a la barra colapsada:
   * `sidebarFooter={({ collapsed }) => <SidebarUser name="Ana" collapsed={collapsed} onSignOut={salir} />}`.
   */
  sidebarFooter?: SidebarProps["footer"];
  /**
   * Título en la cabecera (en móvil se ve junto al botón ☰). Sin `title` ni `headerActions` la
   * cabecera se oculta en tablet y escritorio, y en celular queda solo el ☰.
   */
  title?: React.ReactNode;
  /**
   * Acciones a la derecha de la cabecera: notificaciones, usuario. Para "Cerrar sesión" basta
   * `sidebarFooter` con `SidebarUser`, sin cabecera.
   */
  headerActions?: React.ReactNode;
  /**
   * Barra bajo la cabecera que sigue fija al bajar (migas de pan, datos del registro abierto).
   * Ocupa el ancho de la columna del contenido; los mensajes de `useToast()` salen encima.
   */
  subheader?: React.ReactNode;
  /** Contenido de la página. */
  children: React.ReactNode;
  /** Ancho máximo del contenido: none, lg (72rem, por defecto) o md (56rem). */
  maxWidth?: "none" | "md" | "lg";
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`):
   * `openMenu`, `skipToContent`, `bottomNav`, `loading` y `more`.
   */
  labels?: Partial<UiMessages["appShell"]>;
  /**
   * Fondo de la barra lateral: `default`, el de la página; `subtle`, con un tinte de
   * `sidebarColor`; `solid`, de ese color entero, con el texto que contraste.
   */
  sidebarTone?: SidebarProps["tone"];
  /** Color para `sidebarTone`, en hex de 6 dígitos (el de la marca). Por defecto, el primario oscuro. */
  sidebarColor?: SidebarProps["toneColor"];
  /** Textos del menú lateral (contraer, expandir, cerrar, navegación). */
  sidebarLabels?: SidebarProps["labels"];
  /**
   * Incluye `ToastProvider`: dentro del panel, `useToast()` muestra los mensajes del servidor como
   * una franja sobre la cabecera, los paneles y los diálogos, sin empujar el contenido. Pon `false` solo si la app ya tiene su propio proveedor más arriba.
   */
  toasts?: boolean;
  /**
   * Carga del contenido al cambiar de pantalla: solo el área de contenido muestra el indicador
   * (el menú y la cabecera no cambian). Los hijos siguen montados, atenuados y sin interacción.
   */
  loading?: boolean;
  /** Texto accesible de la carga. */
  loadingLabel?: string;
  /**
   * Barra inferior en el celular con las secciones principales (3 o 4; si pasas más, solo entran las 4
   * primeras, y las demás se encuentran en "Más"). AppShell agrega al final
   * "Más", que abre el menú lateral con todas las opciones; con ella la cabecera no muestra ☰.
   * Lleva el mismo fondo que el menú (`sidebarTone`, `sidebarColor`).
   */
  bottomNav?: {
    /** Secciones principales (sin "Más"). */
    items: BottomNavigationItem[];
    /** Texto de la opción que abre el menú (por defecto "Más"). */
    moreLabel?: string;
  };
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/** Las que caben junto a "Más" en un teléfono de 320 px sin cortar el texto. */
const MAX_BOTTOM_ITEMS = 4;

/**
 * Estructura de un panel: barra lateral (Sidebar), cabecera con ☰ en móvil y contenido.
 * Es la base de todas las pantallas de administración.
 */
export default function AppShell({
  sections,
  bottomSections,
  currentPath,
  brand,
  brandCollapsed,
  linkComponent,
  storageKey,
  defaultCollapsed,
  collapsed,
  onCollapsedChange,
  collapsePosition,
  sidebarFooter,
  title,
  headerActions,
  subheader,
  children,
  maxWidth = "lg",
  labels,
  toasts = true,
  loading = false,
  loadingLabel,
  sidebarTone,
  sidebarColor,
  sidebarLabels,
  bottomNav,
}: AppShellProps) {
  const text = useUiMessages("appShell", labels);
  const mainId = `${useId()}-contenido`;
  const [mobileOpen, setMobileOpen] = useState(false);

  const mainItems = bottomNav?.items.slice(0, MAX_BOTTOM_ITEMS) ?? [];

  const shell = (
    <div className={cx(styles.shell, bottomNav && styles.withBottomNav)}>
      <a href={`#${mainId}`} className={styles.skip}>
        {text.skipToContent}
      </a>
      <Sidebar
        sections={sections}
        bottomSections={bottomSections}
        currentPath={currentPath}
        brand={brand}
        brandCollapsed={brandCollapsed}
        linkComponent={linkComponent}
        storageKey={storageKey}
        defaultCollapsed={defaultCollapsed}
        collapsed={collapsed}
        onCollapsedChange={onCollapsedChange}
        collapsePosition={collapsePosition}
        footer={sidebarFooter}
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
        tone={sidebarTone}
        toneColor={sidebarColor}
        labels={sidebarLabels}
      />
      <div className={styles.column}>
        {/* Los avisos: una franja sobre la cabecera y los paneles, del ancho de la columna (no tapa el
            menú, abierto ni contraído) y sin alto propio, para no empujar el contenido. */}
        {toasts && (
          <div className={styles.toasts}>
            <ToastRegion variant="band" className={styles.band} />
          </div>
        )}
        <div className={styles.top}>
          {/* Sin título ni acciones la cabecera solo serviría para el ☰: se oculta en tablet y
              escritorio (el menú lateral está a la vista) y, con barra inferior, también en celular. */}
          <header
            className={cx(
              styles.header,
              !title && !headerActions && styles.headerEmpty,
            )}
          >
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setMobileOpen(true)}
              aria-label={text.openMenu}
              aria-expanded={mobileOpen}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                width="20"
                height="20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            {title && <div className={styles.title}>{title}</div>}
            {headerActions && (
              <div className={styles.actions}>{headerActions}</div>
            )}
          </header>
          {subheader && <div className={styles.subheader}>{subheader}</div>}
        </div>
        <main id={mainId} tabIndex={-1} className={styles.main}>
          <div
            className={cx(
              styles.content,
              styles[`max-${maxWidth}`],
              loading && styles.contentLoading,
            )}
            aria-busy={loading || undefined}
          >
            {children}
          </div>
          {loading && (
            <div className={styles.loading} role="status">
              <span className={styles.spinner} aria-hidden="true" />
              <span>{loadingLabel ?? text.loading}</span>
            </div>
          )}
        </main>
      </div>
      {bottomNav && (
        <BottomNavigation
          aria-label={text.bottomNav}
          tone={sidebarTone}
          toneColor={sidebarColor}
          currentPath={currentPath}
          linkComponent={linkComponent}
          items={[
            ...mainItems,
            {
              label: bottomNav.moreLabel ?? text.more,
              icon: (
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z"
                    clipRule="evenodd"
                  />
                </svg>
              ),
              onClick: () => setMobileOpen(true),
              // "Más" se marca si el menú está abierto o si la página actual no está en la barra.
              active:
                mobileOpen ||
                !mainItems.some((i) =>
                  i.active !== undefined
                    ? i.active
                    : Boolean(
                        currentPath &&
                        i.href &&
                        (currentPath === i.href ||
                          (i.href !== "/" &&
                            i.href !== "#/" &&
                            currentPath.startsWith(
                              `${i.href.replace(/\/$/, "")}/`,
                            ))),
                      ),
                ),
            },
          ]}
        />
      )}
    </div>
  );
  return toasts ? (
    <ToastProvider placement="inline">{shell}</ToastProvider>
  ) : (
    shell
  );
}
