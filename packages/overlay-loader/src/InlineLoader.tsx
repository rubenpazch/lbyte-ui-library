import React from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import styles from "./InlineLoader.module.css";

export type InlineLoaderVariant = "default" | "success" | "danger";

export interface InlineLoaderProps {
  /** Qué se está cargando (p. ej. "Cargando módulo…"). */
  message?: string;
  /** Color del indicador. */
  variant?: InlineLoaderVariant;
  /**
   * Ocupa todo el ancho y alto del contenedor y centra el contenido, en vez de una tarjeta
   * compacta. Úsalo cuando la carga ocupa una zona entera (p. ej. el contenido de una ruta).
   */
  fill?: boolean;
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
 * Carga dentro de una zona, sin bloquear el resto. A diferencia de `OverlayLoader`, se queda
 * en su contenedor (p. ej. donde va un microfrontend mientras carga) y el menú se puede seguir
 * usando.
 */
const InlineLoader: React.FC<InlineLoaderProps> = ({
  message,
  variant = "default",
  fill = false,
  spinnerLabel,
  className,
  labels,
}) => {
  const t = useUiMessages("overlayLoader", labels);
  return (
    <div
      className={classNames(
        styles.loader,
        styles[variant],
        fill && styles.fill,
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <span
        className={styles.spinner}
        role="progressbar"
        aria-label={spinnerLabel ?? message ?? t.loading}
      />
      {message ? <span className={styles.message}>{message}</span> : null}
    </div>
  );
};

export default InlineLoader;
