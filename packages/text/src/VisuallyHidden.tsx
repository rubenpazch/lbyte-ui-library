import React from "react";
import styles from "./Text.module.css";

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLElement> {
  /** Etiqueta HTML: `span` (por defecto), `div`, `h2`, `label`… */
  as?: "span" | "div" | "p" | "label" | "h1" | "h2" | "h3" | "legend";
  /** Para `as="label"`: id del campo que describe. */
  htmlFor?: string;
  /** Texto que solo leen los lectores de pantalla. */
  children?: React.ReactNode;
}

/**
 * Texto que no se ve pero sí leen los lectores de pantalla: el nombre de un
 * botón que solo tiene icono, un título de sección implícito o un dato que la
 * pantalla muestra con color.
 */
export default function VisuallyHidden({
  as: Tag = "span",
  className,
  children,
  ...rest
}: VisuallyHiddenProps) {
  const El = Tag as React.ElementType;
  return (
    <El
      className={[styles.visuallyHidden, className].filter(Boolean).join(" ")}
      {...rest}
    >
      {children}
    </El>
  );
}
