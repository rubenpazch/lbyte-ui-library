import { forwardRef, type HTMLAttributes } from "react";
import styles from "./CodeParts.module.css";

/** El aspecto de cada tipo de parte de un código; colores de los tokens `--lb-color-*`. */
export type CodePartTone =
  | "red"
  | "violet"
  | "emerald"
  | "blue"
  | "amber"
  | "indigo"
  | "plain"
  | "muted";

/** Una parte del código: su texto y su color. */
export interface CodePart {
  /** Texto de la parte, tal como va en el código (con sus guiones). */
  text: string;
  /** Color de la parte: uno por tipo de parte (serie, duración, día…). */
  tone: CodePartTone;
}

export interface CodePartsProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /** Partes del código, en orden: juntas forman el código completo. */
  parts: CodePart[];
}

/**
 * Un código mostrado como etiqueta, con cada parte en su color (PE-10DAFFPEW-27): se lee y se
 * copia como el código mismo, y un lector de pantalla lo lee entero. Acepta ref y eventos, así que
 * puede ir dentro de un Tooltip que explique sus partes.
 */
const CodeParts = forwardRef<HTMLSpanElement, CodePartsProps>(
  function CodeParts({ parts, className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={[styles.code, className].filter(Boolean).join(" ")}
        {...rest}
      >
        {parts.map((part, index) => (
          <span key={index} className={styles[part.tone]} data-tone={part.tone}>
            {part.text}
          </span>
        ))}
      </span>
    );
  },
);

export default CodeParts;
