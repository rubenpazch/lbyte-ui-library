import React, { Children, isValidElement } from "react";
import styles from "./AvatarGroup.module.css";

export type AvatarGroupSpacing = "small" | "medium" | number;

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Los avatares del grupo. */
  children: React.ReactNode;
  /** Cuántos avatares se ven antes de mostrar +X. */
  max?: number;
  /** Total de avatares, si hay más de los que se pasan (para el +X). */
  total?: number;
  /** Spacing between avatars */
  spacing?: AvatarGroupSpacing;
  /** Dibuja a tu manera el contador de los que no se ven. */
  renderSurplus?: (surplus: number) => React.ReactNode;
}

const classNames = (...classes: (string | undefined)[]) =>
  classes.filter(Boolean).join(" ");

/**
 * Fila de Avatar superpuestos. Con `max` muestra solo los primeros y un "+N" con el resto
 * (o lo que devuelva `renderSurplus`).
 */
const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      children,
      max,
      total,
      spacing = "medium",
      renderSurplus,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const childrenArray = Children.toArray(children).filter(isValidElement);
    const totalAvatars = total || childrenArray.length;
    const maxToShow = max || childrenArray.length;
    const visibleChildren = childrenArray.slice(0, maxToShow);
    const surplus = totalAvatars - maxToShow;

    const spacingClass =
      typeof spacing === "number"
        ? styles.customSpacing
        : spacing === "small"
          ? styles.spacingSmall
          : styles.spacingMedium;

    const classes = classNames(styles.root, spacingClass, className);

    const combinedStyle = {
      ...style,
      ...(typeof spacing === "number"
        ? ({ "--avatar-spacing": `${spacing}px` } as React.CSSProperties)
        : {}),
    };

    return (
      <div ref={ref} className={classes} style={combinedStyle} {...props}>
        {visibleChildren.map((child, index) => (
          <div key={index} className={styles.avatar}>
            {child}
          </div>
        ))}
        {surplus > 0 && (
          <div className={`${styles.avatar} ${styles.surplus}`}>
            {renderSurplus ? (
              renderSurplus(surplus)
            ) : (
              <div className={styles.surplusContent}>+{surplus}</div>
            )}
          </div>
        )}
      </div>
    );
  },
);

AvatarGroup.displayName = "AvatarGroup";

export default AvatarGroup;
