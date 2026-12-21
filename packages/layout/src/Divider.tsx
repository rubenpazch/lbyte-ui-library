import { cx } from "./responsive";
import type { Space } from "./responsive";
import styles from "./Divider.module.css";

export interface DividerProps {
  /** `horizontal` (por defecto, entre bloques apilados) o `vertical` (entre elementos de una fila). */
  orientation?: "horizontal" | "vertical";
  /** Espacio a cada lado de la línea (escala `--lb-space-*`). Por defecto 0: el espacio suele darlo el gap del Stack. */
  spacing?: Space;
  /** Línea discontinua. */
  dashed?: boolean;
  /** Clase extra. */
  className?: string;
  /** Para pruebas. */
  "data-testid"?: string;
}

/**
 * Línea separadora con el color de borde de la librería: entre secciones de
 * una tarjeta, filas de un resumen o grupos de botones.
 */
export function Divider({
  orientation = "horizontal",
  spacing = 0,
  dashed = false,
  className,
  "data-testid": testId,
}: DividerProps) {
  const classes = cx(
    styles.divider,
    styles[orientation],
    styles[`spacing-${spacing}`],
    dashed && styles.dashed,
    className,
  );
  if (orientation === "vertical")
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={classes}
        data-testid={testId}
      />
    );
  return <hr className={classes} data-testid={testId} />;
}
