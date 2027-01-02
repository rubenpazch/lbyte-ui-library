import React from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import Menu, { type MenuItem } from "@rubenpazch/menu";
import AccountPanel from "./AccountPanel";
import styles from "./SidebarUser.module.css";

export interface SidebarUserProps {
  /** Nombre de la persona con sesión. */
  name: string;
  /** Dato secundario bajo el nombre: rol, correo, organización. */
  detail?: React.ReactNode;
  /** Imagen propia (p. ej. `<img>` o `Avatar`). Por defecto, las iniciales del nombre. */
  avatar?: React.ReactNode;
  /**
   * Versión compacta para la barra colapsada: solo el avatar y el botón con icono. Llega del pie
   * de Sidebar o AppShell: `footer={({ collapsed }) => <SidebarUser collapsed={collapsed} … />}`.
   */
  collapsed?: boolean;
  /** Cerrar sesión. Sin esta función no se muestra el botón. */
  onSignOut?: () => void;
  /**
   * Abrir el perfil de la persona. Con esta función, el avatar y el nombre son un botón
   * (título "Ver mi perfil"). Sin ella, son solo texto.
   */
  onOpenProfile?: () => void;
  /**
   * Opciones de la persona (Mi perfil, Configuración, Ayuda…). Con ellas, toda la fila (avatar,
   * nombre y dato) es un botón que abre un menú, hacia arriba si está al pie; "Cerrar sesión"
   * (`onSignOut`) va al final, en rojo, y ya no hay botón aparte. Contraído, abre el menú el avatar.
   */
  menuItems?: MenuItem[];
  /**
   * La fila abre al lado del menú el panel "Mi cuenta": quién es, "Ver mi perfil"
   * (`onOpenProfile`), tema y alto contraste (solo si la app usa `UiThemeProvider`), las opciones
   * de `menuItems` y "Cerrar sesión" al final. Contraído, lo abre el avatar.
   */
  panel?: boolean;
  /** Contenido propio dentro del panel, bajo el tema (p. ej. el idioma o la sede). Necesita `panel`. */
  panelContent?: React.ReactNode;
  /**
   * Textos de la interfaz (sección `sidebar`). Por defecto, los del idioma activo
   * (`UiLocaleProvider`): `signOut`, `profile`, `account`, `theme`…
   */
  labels?: Partial<UiMessages["sidebar"]>;
  /** Clase extra. */
  className?: string;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/** Iniciales del nombre (primera y última palabra), como UserCard. */
const initialsOf = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? "") : "";
  return ((parts[0][0] ?? "") + last).toUpperCase();
};

const SignOutIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    width="18"
    height="18"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M3 4.25A2.25 2.25 0 0 1 5.25 2h5.5A2.25 2.25 0 0 1 13 4.25v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 0-.75-.75h-5.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 10.75 18h-5.5A2.25 2.25 0 0 1 3 15.75V4.25Z"
      clipRule="evenodd"
    />
    <path
      fillRule="evenodd"
      d="M19 10a.75.75 0 0 0-.75-.75H8.704l1.048-.943a.75.75 0 1 0-1.004-1.114l-2.5 2.25a.75.75 0 0 0 0 1.114l2.5 2.25a.75.75 0 1 0 1.004-1.114l-1.048-.943h9.546A.75.75 0 0 0 19 10Z"
      clipRule="evenodd"
    />
  </svg>
);

const ChevronUpDown = () => (
  <svg
    className={styles.chevron}
    viewBox="0 0 20 20"
    fill="currentColor"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M10.53 3.47a.75.75 0 0 0-1.06 0L6.22 6.72a.75.75 0 0 0 1.06 1.06L10 5.06l2.72 2.72a.75.75 0 1 0 1.06-1.06l-3.25-3.25Zm-4.31 9.81 3.25 3.25a.75.75 0 0 0 1.06 0l3.25-3.25a.75.75 0 1 0-1.06-1.06L10 14.94l-2.72-2.72a.75.75 0 0 0-1.06 1.06Z"
      clipRule="evenodd"
    />
  </svg>
);

/**
 * Quién tiene la sesión y "Cerrar sesión", para el pie de Sidebar o AppShell. Con la barra
 * colapsada se reduce al avatar y un botón con icono, sin desbordar la barra. "Cerrar sesión" va
 * separado por una línea, para no tocarlo por accidente al ir al perfil.
 */
export default function SidebarUser({
  name,
  detail,
  avatar,
  collapsed = false,
  onSignOut,
  onOpenProfile,
  menuItems,
  panel = false,
  panelContent,
  labels,
  className,
}: SidebarUserProps) {
  const text = useUiMessages("sidebar", labels);
  const picture = (
    <span className={styles.avatar} aria-hidden="true">
      {avatar ?? initialsOf(name)}
    </span>
  );

  /** El avatar y el nombre: un botón al perfil si hay onOpenProfile, si no, texto. */
  const identity = (content: React.ReactNode, title?: string) =>
    onOpenProfile ? (
      <button
        type="button"
        className={cx(styles.identity, styles.identityButton)}
        onClick={onOpenProfile}
        title={text.profile}
      >
        {content}
      </button>
    ) : (
      <div className={styles.identity} title={title}>
        {content}
      </div>
    );

  /** Toda la fila es el botón que abre el menú o el panel. */
  const row = (
    <button
      type="button"
      className={cx(styles.identity, styles.identityButton, styles.menuTrigger)}
      title={collapsed ? name : undefined}
    >
      {picture}
      {collapsed && <span className={styles.visuallyHidden}>{name}</span>}
      {!collapsed && (
        <>
          <span className={styles.text}>
            <span className={styles.name}>{name}</span>
            {detail && <span className={styles.detail}>{detail}</span>}
          </span>
          <ChevronUpDown />
        </>
      )}
    </button>
  );

  if (panel) {
    return (
      <div
        className={cx(styles.user, collapsed && styles.collapsed, className)}
      >
        <AccountPanel
          trigger={row}
          name={name}
          detail={detail}
          picture={avatar ?? initialsOf(name)}
          items={menuItems}
          onOpenProfile={onOpenProfile}
          onSignOut={onSignOut}
          signOutIcon={<SignOutIcon />}
          text={text}
        >
          {panelContent}
        </AccountPanel>
      </div>
    );
  }

  // With options, the whole row opens a menu; «Cerrar sesión» goes last
  if (menuItems) {
    const items: MenuItem[] = [
      ...menuItems,
      ...(onSignOut
        ? [
            {
              label: text.signOut,
              icon: <SignOutIcon />,
              danger: true,
              onSelect: onSignOut,
            },
          ]
        : []),
    ];
    return (
      <div
        className={cx(styles.user, collapsed && styles.collapsed, className)}
      >
        <Menu align="start" items={items} trigger={row} />
      </div>
    );
  }

  if (collapsed) {
    return (
      <div className={cx(styles.user, styles.collapsed, className)}>
        {identity(
          <>
            {picture}
            <span className={styles.visuallyHidden}>{name}</span>
          </>,
          name,
        )}
        {onSignOut && (
          <div className={styles.apart}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={onSignOut}
              aria-label={text.signOut}
              title={text.signOut}
            >
              <SignOutIcon />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cx(styles.user, className)}>
      {identity(
        <>
          {picture}
          <span className={styles.text}>
            <span className={styles.name}>{name}</span>
            {detail && <span className={styles.detail}>{detail}</span>}
          </span>
        </>,
      )}
      {onSignOut && (
        <div className={styles.apart}>
          <button type="button" className={styles.signOut} onClick={onSignOut}>
            <SignOutIcon />
            <span>{text.signOut}</span>
          </button>
        </div>
      )}
    </div>
  );
}
