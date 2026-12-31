import React from "react";
import styles from "./Text.module.css";

/** Tamaños de la escala `--lb-font-size-*` (md = 16 px, el del cuerpo; 2xs, solo rótulos de una palabra). */
export type TextSize =
  "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
/** Pesos de la escala `--lb-font-weight-*`. */
export type TextWeight = "regular" | "medium" | "semibold" | "bold";
/**
 * Color del texto según su papel. `inherit` (por defecto en Text) toma el color
 * del contenedor, p. ej. dentro de un Alert o un botón.
 */
export type TextTone =
  | "inherit"
  | "default"
  | "muted"
  | "primary"
  | "link"
  | "danger"
  | "warning"
  | "success"
  | "info"
  | "violet"
  | "indigo"
  | "onColor";
export type TextAlign = "start" | "center" | "end";
/** Cómo se cortan las líneas: `nowrap` (una sola línea), `break` (parte palabras largas) o `preLine` (respeta los saltos de línea del texto). */
export type TextWrap = "normal" | "nowrap" | "break" | "preLine";
export type TextLeading = "none" | "tight" | "snug" | "normal" | "relaxed";
/** Puntos de quiebre (ancho mínimo): sm 640px, md 768px, lg 1024px, xl 1280px. */
export type TextBreakpoint = "base" | "sm" | "md" | "lg" | "xl";
/** Un valor fijo o uno por punto de quiebre: `{ base: "xl", md: "2xl" }`. */
export type TextResponsive<T> = T | Partial<Record<TextBreakpoint, T>>;

/** Etiquetas de texto que puede renderizar Text. */
export type TextElement =
  | "p"
  | "span"
  | "div"
  | "label"
  | "strong"
  | "em"
  | "small"
  | "dt"
  | "dd"
  | "li"
  | "legend"
  | "figcaption"
  | "time"
  | "code"
  | "abbr";

/** Props de estilo comunes a `Text` y `Heading`. */
export interface TextStyleProps {
  /** Tamaño de letra; acepta valores por punto de quiebre (`{ base: "sm", md: "md" }`). Sin valor hereda el del contenedor. */
  size?: TextResponsive<TextSize>;
  /** Peso de la letra. Sin valor hereda el del contenedor. */
  weight?: TextWeight;
  /** Color según su papel: `muted` (secundario), `danger`, `link`… */
  tone?: TextTone;
  /** Alineación horizontal. */
  align?: TextAlign;
  /** Mayúsculas con un poco más de espacio entre letras (rótulos como «ESFERA»). */
  caps?: boolean;
  /** Corta con «…» lo que no entra en una línea. */
  truncate?: boolean;
  /** Muestra a lo más este número de líneas y corta el resto con «…». */
  lineClamp?: 1 | 2 | 3 | 4;
  /** Cómo se cortan las líneas. */
  wrap?: TextWrap;
  /** Interlineado. Sin valor, el que corresponde al tamaño. */
  leading?: TextLeading;
  /** Letra monoespaciada (códigos, montos alineados). */
  mono?: boolean;
  /** Cifras del mismo ancho, para columnas de números. */
  numeric?: boolean;
  /** Cursiva. */
  italic?: boolean;
}

export interface TextProps
  extends TextStyleProps, Omit<React.HTMLAttributes<HTMLElement>, "color"> {
  /** Etiqueta HTML: `p` (por defecto), `span`, `div`, `label`, `dt`, `dd`… */
  as?: TextElement;
  /** Para `as="label"`: id del campo que describe. */
  htmlFor?: string;
  /** Para `as="time"`: fecha en formato de máquina. */
  dateTime?: string;
  /** Texto. */
  children?: React.ReactNode;
  /** Clase extra (para márgenes o posición, no para el estilo del texto). */
  className?: string;
  /** Referencia al elemento del DOM. */
  ref?: React.Ref<HTMLElement>;
}

export const cx = (...c: Array<string | false | undefined | null>) =>
  c.filter(Boolean).join(" ");

/** Clases de un tamaño fijo o por punto de quiebre. */
function sizeClasses(size: TextResponsive<TextSize> | undefined) {
  if (size === undefined) return [];
  if (typeof size === "string") return [styles[`size-${size}`]];
  return (Object.keys(size) as TextBreakpoint[]).map((bp) =>
    bp === "base"
      ? styles[`size-${size[bp]}`]
      : styles[`${bp}-size-${size[bp]}`],
  );
}

/** Las clases de estilo de texto: compartidas por Text y Heading. */
export function textClasses({
  size,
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
}: TextStyleProps) {
  return cx(
    styles.text,
    ...sizeClasses(size),
    weight && styles[`weight-${weight}`],
    tone && tone !== "inherit" && styles[`tone-${tone}`],
    align && styles[`align-${align}`],
    caps && styles.caps,
    truncate && styles.truncate,
    lineClamp && styles.clamp,
    wrap && styles[`wrap-${wrap}`],
    leading && styles[`leading-${leading}`],
    mono && styles.mono,
    numeric && styles.numeric,
    italic && styles.italic,
  );
}

/**
 * Texto con la tipografía de la librería: tamaño, peso, color según su papel y
 * cortes de línea, sin escribir clases. No agrega márgenes: el espacio entre
 * bloques lo dan Stack, Inline o Grid.
 */
export default function Text({
  as: Tag = "p",
  size,
  weight,
  tone = "inherit",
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
}: TextProps) {
  const El = Tag as React.ElementType;
  return (
    <El
      ref={ref}
      className={cx(
        textClasses({
          size,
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
