import React, { useEffect, useState } from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import {
  CheckIcon,
  CloseIcon,
  ErrorIcon,
  ExclamationTriangleIcon,
  InfoIcon,
} from "@rubenpazch/icons";
import styles from "./Toast.module.css";

const classNames = (...classes: Array<string | false | undefined>) =>
  classes.filter(Boolean).join(" ");

export type ToastType = "success" | "error" | "warning" | "info" | "default";

/** Botón dentro de un aviso ("Deshacer"). */
export type ToastAction = {
  label: string;
  /** Al pulsar el botón. */
  onClick: () => void;
};

/** Un aviso de `ToastBanner`. */
export type ToastItem = {
  id: string;
  /** Tipo: define el color y el icono. */
  type: ToastType;
  /** Título en negrita. */
  title?: string;
  /** Texto del aviso. */
  message: string;
  /** Milisegundos antes de cerrarse solo; sin valor, se queda hasta que lo cierran. */
  duration?: number;
  /** Botón de acción. */
  action?: ToastAction;
};

export type ToastBannerProps = {
  /** Avisos visibles `{ id, type, title?, message, duration?, action? }`; con `duration` (ms) se cierran solos. */
  toasts: ToastItem[];
  /** Recibe el `id` del aviso cerrado (por el botón × o al vencer `duration`); quítalo de `toasts`. */
  onClose: (id: string) => void;
  /** @deprecated Usa `labels.close` (o `UiLocaleProvider`). */
  closeAriaLabel?: string;
  className?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["toast"]>;
};

interface ToastBannerItemProps extends ToastItem {
  onClose: (id: string) => void;
  closeAriaLabel: string;
}

const getIcon = (type: ToastType) => {
  switch (type) {
    case "success":
      return <CheckIcon className={styles.iconSvg} size="lg" />;
    case "error":
      return <ErrorIcon className={styles.iconSvg} size="lg" />;
    case "warning":
      return <ExclamationTriangleIcon className={styles.iconSvg} size="lg" />;
    case "info":
      return <InfoIcon className={styles.iconSvg} size="lg" />;
    default:
      return null;
  }
};

const ToastBannerItem: React.FC<ToastBannerItemProps> = ({
  id,
  type,
  title,
  message,
  duration,
  action,
  onClose,
  closeAriaLabel,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const typeClassMap: Record<ToastType, string> = {
    success: styles.toastSuccess,
    error: styles.toastError,
    warning: styles.toastWarning,
    info: styles.toastInfo,
    default: styles.toastDefault,
  };

  useEffect(() => {
    if (duration && duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onClose(id), 300);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={classNames(styles.toast, typeClassMap[type])}
      // Errores y avisos interrumpen al lector de pantalla; el resto se anuncia sin interrumpir.
      role={type === "error" || type === "warning" ? "alert" : "status"}
    >
      <div className={styles.icon}>{getIcon(type)}</div>

      <div className={styles.content}>
        {title && <h3 className={styles.title}>{title}</h3>}
        <p className={styles.message}>{message}</p>
      </div>

      {action && (
        <button
          onClick={() => {
            action.onClick();
            setIsVisible(false);
            setTimeout(() => onClose(id), 300);
          }}
          className={classNames(styles.actionButton, styles.actionButtonBase)}
        >
          {action.label}
        </button>
      )}

      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onClose(id), 300);
        }}
        className={styles.closeButton}
        aria-label={closeAriaLabel}
      >
        <CloseIcon className={styles.closeIcon} size="lg" />
      </button>
    </div>
  );
};

/**
 * Pila de avisos pasajeros que la app controla (`toasts` + `onClose`). En la mayoría de las
 * apps es más simple `ToastProvider` con `useToast()`, que maneja la lista por ti.
 */
export const ToastBanner: React.FC<ToastBannerProps> = ({
  toasts,
  onClose,
  closeAriaLabel,
  className,
  labels,
}) => {
  const t = useUiMessages("toast", labels, { close: closeAriaLabel });
  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      className={classNames(styles.banner, className)}
      aria-live="polite"
      aria-atomic="true"
      data-testid="toast-banner"
    >
      {toasts.map((toast) => (
        <ToastBannerItem
          key={toast.id}
          id={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          duration={toast.duration}
          action={toast.action}
          onClose={onClose}
          closeAriaLabel={t.close}
        />
      ))}
    </div>
  );
};

export default ToastBanner;
