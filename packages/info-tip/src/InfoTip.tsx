import Tooltip from "@rubenpazch/tooltip";
import { ExclamationTriangleIcon, InfoIcon } from "@rubenpazch/icons";
import styles from "./InfoTip.module.css";

export interface InfoTipProps {
  /** Lo que se explica. Es también el nombre accesible del icono. */
  text: string;
  /** info (ⓘ, qué significa el campo) o warning (⚠, qué le falta o no cuadra, en color de advertencia). */
  tone?: "info" | "warning";
  /** Posición del tooltip: top (por defecto), bottom, left o right. */
  placement?: "top" | "bottom" | "left" | "right";
  /** Clase extra para márgenes o posición. */
  className?: string;
}

/**
 * Icono junto a un campo o un título que dice, al pasar el mouse o al enfocarlo, qué significa
 * (ⓘ) o qué le falta (⚠): la explicación no ocupa líneas bajo cada control. Se alcanza con Tab y
 * su texto es su nombre accesible.
 */
export default function InfoTip({
  text,
  tone = "info",
  placement = "top",
  className,
}: InfoTipProps) {
  const warning = tone === "warning";
  const Icon = warning ? ExclamationTriangleIcon : InfoIcon;
  return (
    <Tooltip
      content={text}
      placement={placement}
      tone={warning ? "warning" : "default"}
    >
      <span
        role="img"
        tabIndex={0}
        aria-label={text}
        data-tone={tone}
        className={[styles.tip, warning && styles.warning, className]
          .filter(Boolean)
          .join(" ")}
      >
        <Icon size="sm" />
      </span>
    </Tooltip>
  );
}
