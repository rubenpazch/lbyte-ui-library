import React from "react";
import { ChevronBarIcon, ChevronIcon } from "@rubenpazch/icons";
import {
  toLegacySize,
  useUiMessages,
  formatMessage,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./PaginationItem.module.css";
import type {
  PaginationShape,
  PaginationSize,
  PaginationVariant,
} from "./Pagination";

export interface PaginationItemProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  /** Número de página. */
  page: number;
  /** Qué es el elemento: página, flecha o puntos suspensivos. */
  type:
    | "page"
    | "first"
    | "last"
    | "next"
    | "previous"
    | "start-ellipsis"
    | "end-ellipsis";
  /** Es la página actual. */
  selected?: boolean;
  /** Forma de los botones. */
  shape?: PaginationShape;
  /** Tamaño del botón. */
  size?: PaginationSize;
  /** Aspecto: texto, borde o relleno. */
  variant?: PaginationVariant;
  /** Textos (por defecto, los del idioma activo): `first`, `last`, `next`, `previous`, `page`. */
  labels?: Partial<UiMessages["pagination"]>;
}

const classNames = (...classes: (string | undefined | false)[]) =>
  classes.filter(Boolean).join(" ");

const iconSizeMap: Record<"small" | "medium" | "large", "sm" | "md" | "lg"> = {
  small: "sm",
  medium: "md",
  large: "lg",
};

/**
 * Un botón de Pagination (número, "…", anterior, siguiente, primera o última). Pagination
 * los arma sola; úsalo directo solo para armar una paginación a medida.
 */
const PaginationItem = React.forwardRef<HTMLButtonElement, PaginationItemProps>(
  (
    {
      page,
      type,
      selected = false,
      disabled = false,
      shape = "rounded",
      size: sizeProp = "medium",
      variant = "text",
      className,
      labels,
      ...props
    },
    ref,
  ) => {
    const t = useUiMessages("pagination", labels);
    const size = toLegacySize(sizeProp);
    // Ellipsis are not interactive
    if (type === "start-ellipsis" || type === "end-ellipsis") {
      // Use ASCII ellipsis to keep output portable across environments
      return (
        <div
          className={classNames(
            styles.item,
            styles.ellipsis,
            styles[`size-${size}`],
          )}
        >
          ...
        </div>
      );
    }

    const isNavigationButton =
      type === "first" ||
      type === "last" ||
      type === "next" ||
      type === "previous";

    const renderNavigationIcon = () => {
      const iconSize = iconSizeMap[size];

      if (type === "first") {
        return (
          <ChevronBarIcon
            direction="left"
            size={iconSize}
            className={styles.icon}
            aria-hidden="true"
          />
        );
      }

      if (type === "last") {
        return (
          <ChevronBarIcon
            direction="right"
            size={iconSize}
            className={styles.icon}
            aria-hidden="true"
          />
        );
      }

      if (type === "next") {
        return (
          <ChevronIcon
            direction="right"
            size={iconSize}
            className={styles.icon}
            aria-hidden="true"
          />
        );
      }

      if (type === "previous") {
        return (
          <ChevronIcon
            direction="left"
            size={iconSize}
            className={styles.icon}
            aria-hidden="true"
          />
        );
      }

      return null;
    };

    const getButtonContent = () => {
      switch (type) {
        case "first":
        case "last":
        case "next":
        case "previous":
          return renderNavigationIcon();
        default:
          return page;
      }
    };

    const classes = classNames(
      styles.item,
      styles.button,
      styles[`size-${size}`],
      styles[`shape-${shape}`],
      styles[`variant-${variant}`],
      selected && styles.selected,
      disabled && styles.disabled,
      isNavigationButton && styles.navigation,
      className,
    );

    return (
      <button
        ref={ref}
        type="button"
        className={classes}
        disabled={disabled}
        aria-label={
          type === "first"
            ? t.first
            : type === "last"
              ? t.last
              : type === "next"
                ? t.next
                : type === "previous"
                  ? t.previous
                  : formatMessage(t.page, { page })
        }
        aria-current={selected ? "page" : undefined}
        {...props}
      >
        {getButtonContent()}
      </button>
    );
  },
);

PaginationItem.displayName = "PaginationItem";

export default PaginationItem;
