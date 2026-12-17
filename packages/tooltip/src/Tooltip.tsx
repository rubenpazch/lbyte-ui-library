import React, { useId, useRef, useState } from "react";
import { useEscapeKey, useFloatingPanel } from "@rubenpazch/shared";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  /** Texto del tooltip (breve, sin elementos interactivos). */
  content: React.ReactNode;
  /** Elemento que lo dispara (un botón, un icono con foco). Debe aceptar ref y eventos. */
  children: React.ReactElement;
  /** Posición: top (por defecto), bottom, left o right. Si ahí no cabe, pasa al lado opuesto. */
  placement?: "top" | "bottom" | "left" | "right";
  /** Espera en ms antes de mostrarse al pasar el mouse (por defecto 300). */
  delay?: number;
  /** default (oscuro) o warning (color de advertencia, para lo que aún falta o no cuadra). */
  tone?: "default" | "warning";
}

/**
 * Texto de ayuda al pasar el mouse o enfocar con el teclado; se cierra con Escape. Se asocia al
 * elemento con aria-describedby. No pongas acciones dentro: usa Menu o Modal.
 */
export default function Tooltip({
  content,
  children,
  placement = "top",
  delay = 300,
  tone = "default",
}: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Sin gastar la tecla: el mismo Escape cierra la ventana que contiene al elemento
  useEscapeKey(() => setOpen(false), open, { passive: true });
  const anchorRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  useFloatingPanel({
    open,
    anchorRef,
    panelRef: tipRef,
    side: placement,
    align: "center",
    gap: 6,
    onAnchorHidden: () => setOpen(false),
  });

  const show = (wait: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), wait);
  };
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(false);
  };

  const child = children as React.ReactElement<Record<string, unknown>>;
  const props = child.props as Record<string, (e: unknown) => void> & {
    "aria-describedby"?: string;
  };
  const trigger = React.cloneElement(child, {
    "aria-describedby":
      [props["aria-describedby"], open ? id : undefined]
        .filter(Boolean)
        .join(" ") || undefined,
    onMouseEnter: (e: unknown) => {
      props.onMouseEnter?.(e);
      show(delay);
    },
    onMouseLeave: (e: unknown) => {
      props.onMouseLeave?.(e);
      hide();
    },
    onFocus: (e: unknown) => {
      props.onFocus?.(e);
      show(0);
    },
    onBlur: (e: unknown) => {
      props.onBlur?.(e);
      hide();
    },
  });

  return (
    <span className={styles.wrapper} ref={anchorRef}>
      {trigger}
      {open && (
        <span
          ref={tipRef}
          role="tooltip"
          id={id}
          className={[styles.floatingTip, tone === "warning" && styles.warning]
            .filter(Boolean)
            .join(" ")}
        >
          {content}
        </span>
      )}
    </span>
  );
}
