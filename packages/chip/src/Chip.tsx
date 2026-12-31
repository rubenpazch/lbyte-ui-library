import * as React from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import { CloseIcon } from "@rubenpazch/icons";
import styles from "./Chip.module.css";

export type ChipVariant = "filled" | "outlined" | "soft";
export type ChipColor =
  "default" | "primary" | "success" | "warning" | "error" | "info";
export type ChipSize = "sm" | "md";

export interface ChipProps extends React.HTMLAttributes<HTMLElement> {
  /** Contenido del chip. */
  label?: React.ReactNode;
  /** Aspecto: relleno, borde o tono suave. */
  variant?: ChipVariant;
  /** Color del chip. */
  color?: ChipColor;
  /** Chip size */
  size?: ChipSize;
  /** Icono antes del texto. */
  icon?: React.ReactNode;
  /** Avatar u otro elemento al inicio. */
  avatar?: React.ReactNode;
  /** Se llama al pulsar el botón de quitar; si se pasa, el botón aparece. */
  onDelete?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Custom delete icon element */
  deleteIcon?: React.ReactNode;
  /** Texto accesible del botón de quitar. @deprecated Usa `labels.delete`. */
  deleteAriaLabel?: string;
  /** El chip se puede pulsar, como un botón. */
  clickable?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Marca el chip como elegido. */
  selected?: boolean;
  /** Elemento o componente raíz. */
  component?: React.ElementType;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["chip"]>;
}

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

const sizeClassMap: Record<ChipSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
};

const variantClassMap: Record<ChipVariant, string> = {
  filled: styles.variantFilled,
  outlined: styles.variantOutlined,
  soft: styles.variantSoft,
};

const colorClassMap: Record<ChipColor, string> = {
  default: styles.colorDefault,
  primary: styles.colorPrimary,
  success: styles.colorSuccess,
  warning: styles.colorWarning,
  error: styles.colorError,
  info: styles.colorInfo,
};

/**
 * Etiqueta compacta: un estado, un filtro o un valor elegido. Puede ser clicable (`clickable`,
 * `selected` para alternar) y eliminable (`onDelete` muestra el botón ×).
 */
const Chip = React.forwardRef<HTMLElement, ChipProps>(
  (
    {
      label,
      variant = "filled",
      color = "default",
      size = "md",
      icon,
      avatar,
      onDelete,
      deleteIcon,
      deleteAriaLabel,
      clickable = false,
      disabled = false,
      selected = false,
      component,
      className,
      onClick,
      onKeyDown,
      role,
      tabIndex,
      labels,
      ...rest
    },
    ref,
  ) => {
    const t = useUiMessages("chip", labels, { delete: deleteAriaLabel });
    // Avoid rendering button inside button when deletable+clickable
    const shouldUseButton = component
      ? component === "button"
      : clickable && !onDelete;

    const Component = component || (shouldUseButton ? "button" : "div");
    const isButtonElement = Component === "button";
    // Con las dos acciones, el chip y "quitar" son dos botones hermanos: uno dentro de otro no
    // se puede usar con lector de pantalla.
    const splitActions = !!clickable && !!onDelete && !component && !role;

    const classes = classNames(
      styles.root,
      styles.interactive,
      sizeClassMap[size],
      variantClassMap[variant],
      colorClassMap[color],
      clickable ? styles.clickable : undefined,
      disabled ? styles.disabled : undefined,
      selected ? styles.selected : undefined,
      className,
    );

    const computedTabIndex =
      clickable && !isButtonElement ? (tabIndex ?? 0) : tabIndex;

    const roleProp =
      role ?? (clickable && !isButtonElement ? "button" : undefined);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(event);

      if (
        clickable &&
        !isButtonElement &&
        !disabled &&
        !event.defaultPrevented &&
        (event.key === "Enter" || event.key === " ")
      ) {
        event.preventDefault();
        onClick?.(
          event as unknown as React.MouseEvent<HTMLElement, MouseEvent>,
        );
      }
    };

    const action = {
      role: roleProp,
      tabIndex: computedTabIndex,
      "aria-pressed": clickable ? selected : undefined,
      "aria-disabled": disabled ? ("true" as const) : undefined,
      onKeyDown: handleKeyDown,
    };
    const content = (
      <>
        {avatar && <span className={styles.avatar}>{avatar}</span>}
        {icon && !avatar && <span className={styles.icon}>{icon}</span>}
        {label && <span className={styles.label}>{label}</span>}
      </>
    );

    return (
      <Component
        ref={ref as React.Ref<HTMLElement>}
        className={classes}
        type={isButtonElement ? "button" : undefined}
        {...(splitActions ? undefined : action)}
        data-variant={variant}
        data-color={color}
        data-size={size}
        data-clickable={clickable ? "true" : "false"}
        data-disabled={disabled ? "true" : "false"}
        data-selected={selected ? "true" : "false"}
        onClick={disabled ? undefined : onClick}
        {...rest}
      >
        {splitActions ? (
          <span className={styles.action} {...action}>
            {content}
          </span>
        ) : (
          content
        )}
        {onDelete && (
          <button
            type="button"
            className={styles.deleteButton}
            aria-label={t.delete}
            onClick={(event) => {
              if (disabled) return;
              event.stopPropagation();
              onDelete(event);
            }}
            data-testid="chip-delete"
          >
            {deleteIcon || <CloseIcon size="sm" />}
          </button>
        )}
      </Component>
    );
  },
);

Chip.displayName = "Chip";

export default Chip;
