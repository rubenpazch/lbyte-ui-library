import React from "react";
import styles from "./InfoRow.module.css";

type InfoRowVariant =
  | "default"
  | "blue"
  | "yellow"
  | "purple"
  | "green"
  | "red"
  | "indigo"
  | "gray";

/** `responsive`: texto y espacios chicos en el celular, tamaño `md` desde 768 px. */
type InfoRowSize = "xs" | "sm" | "md" | "lg" | "responsive";
type InfoRowLayout = "vertical" | "horizontal" | "inline" | "compact";

interface InfoRowProps {
  /** Icono del dato (de @rubenpazch/icons). */
  icon: React.ReactNode;
  label: string;
  /** Valor que se muestra. */
  value: string;
  /**
   * Color de fondo: default (sin fondo), blue, yellow, purple, green, red, indigo o gray.
   * En óptica: blue = visión lejana, yellow = cercana, purple = ambas.
   */
  variant?: InfoRowVariant;
  /** Tamaño: xs, sm, md (por defecto), lg o responsive (chico en celular, md desde 768 px). */
  size?: InfoRowSize;
  /**
   * Disposición: vertical (icono y texto apilados, por defecto), horizontal (todo en una
   * línea), inline (una línea con poco espacio) o compact (mínimo espacio, listas densas).
   */
  layout?: InfoRowLayout;
  /** Oculta el icono (p. ej. en pantallas chicas). */
  hideIcon?: boolean;
  /** Oculta la etiqueta y deja solo el valor (p. ej. en celular). */
  hideLabel?: boolean;
  className?: string;
  /** Elemento accionable a la derecha: enlace, Button o IconButton. */
  action?: React.ReactNode;
  /**
   * Reduce el relleno vertical y conserva el horizontal (filas densas).
   * En `layout="horizontal"` se aplica siempre.
   */
  compactVerticalPadding?: boolean;
}

function classNames(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Fila de dato con icono, etiqueta y valor, para vistas de detalle (ficha de un paciente,
 * de un pedido). Con `action` muestra un enlace o botón a la derecha.
 */
const InfoRow: React.FC<InfoRowProps> = ({
  icon,
  label,
  value,
  variant = "default",
  size = "md",
  layout = "vertical",
  hideIcon = false,
  hideLabel = false,
  className = "",
  action,
  compactVerticalPadding = false,
}) => {
  // Get variant classes
  const variantClass =
    styles[`variant${variant.charAt(0).toUpperCase() + variant.slice(1)}`];
  const iconColorClass =
    styles[`iconColor${variant.charAt(0).toUpperCase() + variant.slice(1)}`];
  const labelColorClass =
    styles[`labelColor${variant.charAt(0).toUpperCase() + variant.slice(1)}`];

  // Get size classes
  const paddingClass =
    styles[`padding${size.charAt(0).toUpperCase() + size.slice(1)}`];
  const spacingClass =
    styles[`spacing${size.charAt(0).toUpperCase() + size.slice(1)}`];
  const labelSizeClass =
    styles[`label${size.charAt(0).toUpperCase() + size.slice(1)}`];
  const valueSizeClass =
    styles[`value${size.charAt(0).toUpperCase() + size.slice(1)}`];

  // Get layout classes
  const layoutClass =
    styles[`layout${layout.charAt(0).toUpperCase() + layout.slice(1)}`];

  // Build container classes
  const containerClasses = classNames(
    styles.container,
    layoutClass,
    spacingClass,
    variant !== "default" ? variantClass : undefined,
    variant !== "default" ? styles.rounded : undefined,
    paddingClass,
    (layout === "horizontal" || compactVerticalPadding) &&
      styles[`compact${size.charAt(0).toUpperCase() + size.slice(1)}`],
    className,
  );

  // Render icon conditionally
  const renderIcon = () => {
    if (hideIcon) return null;
    const iconContainerClass =
      layout === "horizontal" || layout === "inline"
        ? styles.iconContainerHorizontal
        : styles.iconContainer;

    return (
      <div
        className={classNames(
          iconContainerClass,
          iconColorClass,
          size === "responsive" && styles.sizeResponsiveIcon,
        )}
        data-testid="info-row-icon"
      >
        {icon}
      </div>
    );
  };

  // Render label conditionally
  const renderLabel = () => {
    if (hideLabel) return null;
    return (
      <span
        className={classNames(styles.label, labelSizeClass, labelColorClass)}
        data-testid="info-row-label"
      >
        {label}
      </span>
    );
  };

  // Render value
  const renderValue = () => {
    return (
      <span
        className={classNames(styles.value, valueSizeClass)}
        data-testid="info-row-value"
      >
        {value}
      </span>
    );
  };

  // Render content based on layout
  const renderContent = () => {
    if (layout === "horizontal") {
      return (
        <div className={styles.contentHorizontal}>
          {!hideLabel && renderLabel()}
          {renderValue()}
        </div>
      );
    }

    if (layout === "inline") {
      return (
        <div className={styles.contentInline}>
          {!hideLabel && renderLabel()}
          {!hideLabel && <span className={styles.separator}>:</span>}
          {renderValue()}
        </div>
      );
    }

    // Vertical and compact layouts
    return (
      <div className={styles.content}>
        <div className={styles.labelValueWrapper}>
          {!hideLabel && renderLabel()}
          {renderValue()}
        </div>
      </div>
    );
  };

  return (
    <div
      className={containerClasses}
      data-testid="info-row"
      data-variant={variant}
      data-size={size}
      data-layout={layout}
    >
      {renderIcon()}
      {renderContent()}
      {action && (
        <div className={styles.action} data-testid="info-row-action">
          {action}
        </div>
      )}
    </div>
  );
};

export default InfoRow;
