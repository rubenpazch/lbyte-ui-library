import React from "react";
import { toLegacySize } from "@rubenpazch/shared";
import styles from "./Button.module.css";

export type ButtonVariant = "text" | "contained" | "outlined";
export type ButtonColor =
  "primary" | "secondary" | "success" | "error" | "warning" | "info";
export type ButtonSize = "small" | "medium" | "large";
/** Tamaño aceptado en la prop: sm/md/lg (estándar) o small/medium/large. */
export type ButtonSizeProp = ButtonSize | "sm" | "md" | "lg";

type ButtonBaseProps = {
  /** Button variant style */
  variant?: ButtonVariant;
  /** Button color theme */
  color?: ButtonColor;
  /** Tamaño: sm, md (por defecto) o lg; también small, medium, large. */
  size?: ButtonSizeProp;
  /** Disabled state */
  disabled?: boolean;
  /** Muestra un indicador de carga y bloquea el botón. */
  loading?: boolean;
  /** Icono antes del texto. */
  startIcon?: React.ReactNode;
  /** Icono después del texto. */
  endIcon?: React.ReactNode;
  /** Ocupa todo el ancho disponible. */
  fullWidth?: boolean;
  /** Disable elevation/shadow effects */
  disableElevation?: boolean;
  children?: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    /** Elemento que se dibuja: "button" (por defecto) o "a" para un enlace con aspecto de botón. */
    component?: "button";
    /** Solo con `component="a"`: destino del enlace. */
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    /** Elemento que se dibuja: "a" para un enlace con aspecto de botón. */
    component?: "a";
    /** Destino del enlace (con `component="a"`). */
    href?: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

const sizeClassMap: Record<ButtonSize, string> = {
  small: styles.sizeSmall,
  medium: styles.sizeMedium,
  large: styles.sizeLarge,
};

const getColorVariantClass = (
  color: ButtonColor,
  variant: ButtonVariant,
): string => {
  const key =
    `${variant}${color.charAt(0).toUpperCase()}${color.slice(1)}` as keyof typeof styles;
  return styles[key] || "";
};

const LoadingSpinner: React.FC<{ size: ButtonSize }> = ({ size }) => {
  const sizeMap = { small: 14, medium: 18, large: 22 };
  const spinnerSize = sizeMap[size];

  return (
    <svg
      className={styles.spinner}
      width={spinnerSize}
      height={spinnerSize}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        className={styles.spinnerCircle}
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Botón de acción con variantes (contained, outlined, text), colores y tamaños.
 * Muestra un spinner y se desactiva con `loading`; con `component="a"` y `href` es un enlace.
 * Para un botón solo con icono usa IconButton.
 */
const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>((props, ref) => {
  const {
    variant = "text",
    color = "primary",
    size: sizeProp = "medium",
    component,
    className,
    loading = false,
    startIcon,
    endIcon,
    fullWidth = false,
    disableElevation = false,
    children,
    ...rest
  } = props;

  const size = toLegacySize(sizeProp) as ButtonSize;
  const disabled = "disabled" in props ? props.disabled : false;
  const href = "href" in props ? props.href : undefined;
  const Component = component || ((href ? "a" : "button") as any);
  const isDisabled = disabled || loading;

  const classes = classNames(
    styles.root,
    styles[variant],
    getColorVariantClass(color, variant),
    sizeClassMap[size],
    isDisabled ? styles.disabled : undefined,
    fullWidth ? styles.fullWidth : undefined,
    disableElevation ? styles.noElevation : undefined,
    loading ? styles.loading : undefined,
    className,
  );

  // type="button" por defecto: sin él, un botón dentro de un <form> lo envía (HTML usa "submit").
  // Para enviar, pasa type="submit".
  const buttonProps =
    Component === "button"
      ? {
          disabled: isDisabled,
          type: ("type" in props && props.type) || "button",
        }
      : {};
  const linkProps =
    Component === "a" ? { href, "aria-disabled": isDisabled } : {};

  return (
    <Component
      ref={ref}
      className={classes}
      {...buttonProps}
      {...linkProps}
      // Mientras carga, la acción está en curso: los lectores de pantalla y las pruebas lo ven.
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && (
        <span className={styles.loadingWrapper}>
          <LoadingSpinner size={size} />
        </span>
      )}
      <span
        className={classNames(
          styles.content,
          loading ? styles.contentHidden : undefined,
        )}
      >
        {startIcon && <span className={styles.startIcon}>{startIcon}</span>}
        {children}
        {endIcon && <span className={styles.endIcon}>{endIcon}</span>}
      </span>
    </Component>
  );
});

Button.displayName = "Button";

export default Button;
