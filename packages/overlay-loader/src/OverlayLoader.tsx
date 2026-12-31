import React from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import styles from "./OverlayLoader.module.css";

export type OverlayLoaderVariant = "default" | "success" | "danger";

export interface OverlayLoaderProps {
  /** Si se muestra. Al pasar a `false` se desvanece y deja de tapar la pantalla. */
  open?: boolean;
  /** Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`. */
  visible?: boolean;
  /** Primary line describing what is happening (e.g. "Estamos cargando la aplicación"). */
  message?: string;
  /** Título destacado encima del mensaje. */
  title?: string;
  /** Color del indicador. */
  variant?: OverlayLoaderVariant;
  /** Texto accesible del indicador. Por defecto, el mensaje o "Cargando". */
  spinnerLabel?: string;
  /** Clase extra para el elemento raíz. */
  className?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["overlayLoader"]>;
}

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

/**
 * Carga a pantalla completa. La app decide cuándo está abierta (`open`) y qué dice
 * (`message`), así sirve para arrancar, entrar o salir. No guarda estado: aparece y desaparece
 * solo con CSS.
 */
const OverlayLoader: React.FC<OverlayLoaderProps> = ({
  open,
  visible: visibleProp,
  message,
  title,
  variant = "default",
  spinnerLabel,
  className,
  labels,
}) => {
  const visible = open ?? visibleProp ?? false;
  const t = useUiMessages("overlayLoader", labels);
  return (
    <div
      className={classNames(styles.overlay, styles[variant], className)}
      data-visible={visible ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-hidden={visible ? undefined : "true"}
    >
      <div className={styles.content}>
        <span
          className={styles.spinner}
          role="progressbar"
          aria-label={spinnerLabel ?? message ?? t.loading}
        />
        {title ? <p className={styles.title}>{title}</p> : null}
        {message ? <p className={styles.message}>{message}</p> : null}
      </div>
    </div>
  );
};

export default OverlayLoader;
