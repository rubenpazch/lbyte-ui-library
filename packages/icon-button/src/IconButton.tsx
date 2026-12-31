import React, { useRef, useState } from "react";
import { toLegacySize, useFloatingPanel } from "@rubenpazch/shared";
import styles from "./IconButton.module.css";

export type IconButtonVariant =
  | "default"
  | "secondary"
  | "black"
  | "gradient-green"
  | "solid-green"
  | "blue"
  | "pink"
  | "warning"
  | "danger";
/** Tamaño: sm o md (estándar); también small o medium. */
export type IconButtonSize = "small" | "medium" | "large" | "sm" | "md" | "lg";
export type IconButtonShape = "rounded" | "square";
export type IconButtonFocusStyle = "filled" | "outline" | "underline";
export type IconButtonFocusTrigger =
  "self" | "sibling" | "parent" | "grandparent";
export type IconPosition = "start" | "end";
export type LabelPosition = "start" | "end" | "top" | "bottom";
export type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** El icono (p. ej. `<TrashIcon />` de @rubenpazch/icons). */
  icon: React.ReactNode;
  /** Color: default (primario), secondary, black, gradient-green, solid-green, blue, pink, warning o danger. */
  variant?: IconButtonVariant;
  /** Tamaño: sm/small, md/medium (por defecto) o lg/large. */
  size?: IconButtonSize;
  /** Forma del botón solo con icono: rounded (círculo, por defecto) o square. Con texto no aplica. */
  shape?: IconButtonShape;
  /** Fondo lleno del color de `variant`; por defecto es contorno. */
  filled?: boolean;
  /** Sin fondo ni borde, solo el icono en color (acciones secundarias en tablas y tarjetas). */
  quiet?: boolean;
  /** Invierte `filled`: el contorno pasa a lleno y viceversa. */
  inverted?: boolean;
  /** Aspecto de enlace: subraya al pasar el ratón. */
  linkStyle?: boolean;
  /** Cómo se marca el foco del teclado: filled (anillo, por defecto), outline o underline. */
  focusStyleType?: IconButtonFocusStyle;
  /**
   * Solo pone `data-focus-trigger` en el botón, para estilos de la app (p. ej. resaltar el
   * contenedor). La librería no le da estilo.
   */
  focusTriggerType?: IconButtonFocusTrigger;
  /** Con texto: el icono va antes (start, por defecto) o después (end) del texto. */
  iconPosition?: IconPosition;
  /**
   * Texto visible junto al icono (igual que `children`). Sin texto, el botón es solo icono y
   * necesita `aria-label`.
   */
  label?: React.ReactNode;
  /**
   * Lado del texto respecto al icono: end (derecha), start (izquierda), top (encima) o bottom
   * (debajo). Si no se pasa, lo decide `iconPosition`.
   */
  labelPosition?: LabelPosition;
  /**
   * Texto que aparece al pasar el ratón o enfocar el botón. Si es texto y el botón es solo icono,
   * también es su nombre accesible cuando no hay `aria-label`.
   */
  tooltip?: React.ReactNode;
  /** Lado del tooltip: top (por defecto), bottom, left o right. */
  tooltipPosition?: TooltipPosition;
  /** Texto visible junto al icono; tiene prioridad sobre `label`. */
  children?: React.ReactNode;
}

/**
 * Botón con icono, solo o con texto. Solo con icono necesita `aria-label` o `tooltip` (y conviene un
 * `tooltip`). Para un botón de texto con icono opcional, Button suele ser mejor opción.
 */
const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      variant = "default",
      size: sizeProp = "medium",
      shape = "rounded",
      filled = false,
      quiet = false,
      inverted = false,
      linkStyle = false,
      focusStyleType = "filled",
      focusTriggerType = "self",
      iconPosition = "start",
      label,
      labelPosition,
      tooltip,
      tooltipPosition = "top",
      className,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const size = toLegacySize(sizeProp);
    const [showTooltip, setShowTooltip] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const tipRef = useRef<HTMLDivElement>(null);
    useFloatingPanel({
      open: !!tooltip && showTooltip,
      anchorRef: rootRef,
      panelRef: tipRef,
      side: tooltipPosition,
      align: "center",
      gap: 8,
      onAnchorHidden: () => setShowTooltip(false),
    });
    const tip = tooltip && showTooltip && (
      <div ref={tipRef} className={styles.floatingTip}>
        {tooltip}
      </div>
    );

    // Inverted styles (outline becomes filled and vice versa)
    const isFilledStyle = inverted ? !filled : filled;

    // Determine variant class
    const getVariantClass = () => {
      if (disabled && quiet) {
        return styles.disabledQuiet;
      }

      const variantKey = variant.replace(/-./g, (m) => m[1].toUpperCase());
      const capitalizedVariant =
        variantKey.charAt(0).toUpperCase() + variantKey.slice(1);

      let styleType;
      if (quiet) {
        styleType = "Quiet";
      } else if (isFilledStyle) {
        styleType = "Filled";
      } else {
        styleType = "Outlined";
      }

      return styles[`variant${capitalizedVariant}${styleType}`];
    };

    const variantClass = getVariantClass();
    const sizeClass = {
      small: styles.sizeSmall,
      medium: styles.sizeMedium,
      large: styles.sizeLarge,
    }[size];
    const textSizeClass = {
      small: styles.textSmall,
      medium: styles.textMedium,
      large: styles.textLarge,
    }[size];
    const shapeClass =
      shape === "square" ? styles.shapeSquare : styles.shapeRounded;
    const iconSizeClass = {
      small: styles.iconSmall,
      medium: styles.iconMedium,
      large: styles.iconLarge,
    }[size];
    const focusClass =
      styles[
        `focus${focusStyleType.charAt(0).toUpperCase() + focusStyleType.slice(1)}`
      ];

    // If icon-only button (no children, no label)
    if (!children && !label) {
      const buttonClasses = [
        styles.button,
        sizeClass,
        variantClass,
        shapeClass,
        disabled && styles.disabled,
        focusClass,
        linkStyle && !disabled && styles.linkStyle,
        className,
      ]
        .filter(Boolean)
        .join(" ");

      return (
        <div className={styles.root} ref={rootRef}>
          <button
            ref={ref}
            // Sin nombre propio, lo que dice el tooltip es lo que lee un lector de pantalla.
            aria-label={
              typeof tooltip === "string" && !props["aria-labelledby"]
                ? tooltip
                : undefined
            }
            disabled={disabled}
            className={buttonClasses}
            data-focus-trigger={focusTriggerType}
            onMouseEnter={() => tooltip && setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onFocus={() => tooltip && setShowTooltip(true)}
            onBlur={() => setShowTooltip(false)}
            {...props}
            type={type}
          >
            <span className={iconSizeClass}>{icon}</span>
          </button>
          {tip}
        </div>
      );
    }

    // Icon button with text
    const textButtonClasses = [
      styles.button,
      textSizeClass,
      variantClass,
      styles.roundedLg,
      disabled && styles.disabled,
      focusClass,
      linkStyle && !disabled && styles.linkStyle,
      styles.whitespaceNowrap,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    // Arrange icon and text based on position
    const iconElement = <span className={iconSizeClass}>{icon}</span>;
    const textElement = children || label;

    const place = labelPosition ?? (iconPosition === "start" ? "end" : "start");
    const content =
      place === "end" || place === "bottom" ? (
        <>
          {iconElement}
          {textElement}
        </>
      ) : (
        <>
          {textElement}
          {iconElement}
        </>
      );
    const stacked = place === "top" || place === "bottom";

    return (
      <div className={styles.root} ref={rootRef}>
        <button
          ref={ref}
          disabled={disabled}
          className={
            stacked
              ? `${textButtonClasses} ${styles.stacked}`
              : textButtonClasses
          }
          data-focus-trigger={focusTriggerType}
          onMouseEnter={() => tooltip && setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          onFocus={() => tooltip && setShowTooltip(true)}
          onBlur={() => setShowTooltip(false)}
          {...props}
          type={type}
        >
          {content}
        </button>
        {tip}
      </div>
    );
  },
);

IconButton.displayName = "IconButton";

export default IconButton;
