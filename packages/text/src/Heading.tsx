import React from "react";
import { cx, textClasses } from "./Text";
import type { TextStyleProps, TextSize, TextWeight, TextTone } from "./Text";
import styles from "./Text.module.css";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps
  extends
    TextStyleProps,
    Omit<React.HTMLAttributes<HTMLHeadingElement>, "color"> {
  /** Nivel del título en el documento (`h1`…`h6`): ordénalos sin saltos. Define también el tamaño por defecto. */
  level?: HeadingLevel;
  /** Otra etiqueta con el aspecto de título (`div`, `legend`, `p`…), cuando no corresponde un `h*` en el documento. */
  as?: "div" | "p" | "span" | "legend" | "caption";
  /** Texto del título. */
  children?: React.ReactNode;
  /** Clase extra (para márgenes o posición, no para el estilo del texto). */
  className?: string;
  /** Referencia al elemento del DOM. */
  ref?: React.Ref<HTMLElement>;
}

/** Tamaño por defecto de cada nivel. */
const SIZE: Record<HeadingLevel, TextSize> = {
  1: "3xl",
  2: "2xl",
  3: "xl",
  4: "lg",
  5: "md",
  6: "sm",
};

/**
 * Título de una página, sección o tarjeta (`h1`…`h6`) con la tipografía de la
 * librería: el tamaño sale del nivel y se puede cambiar con `size`. Sin márgenes.
 */
export default function Heading({
  level = 2,
  as,
  size,
  weight = "semibold" as TextWeight,
  tone = "default" as TextTone,
  align,
  caps,
  truncate,
  lineClamp,
  wrap,
  leading,
  mono,
  numeric,
  italic,
  className,
  style,
  children,
  ref,
  ...rest
}: HeadingProps) {
  const El = (as ?? `h${level}`) as React.ElementType;
  return (
    <El
      ref={ref}
      className={cx(
        styles.heading,
        textClasses({
          size: size ?? SIZE[level],
          weight,
          tone,
          align,
          caps,
          truncate,
          lineClamp,
          wrap,
          leading,
          mono,
          numeric,
          italic,
        }),
        className,
      )}
      style={
        lineClamp
          ? ({ ...style, "--lb-text-clamp": lineClamp } as React.CSSProperties)
          : style
      }
      {...rest}
    >
      {children}
    </El>
  );
}
