import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import {
  useEscapeKey,
  useUiMessages,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./Menu.module.css";

/** Una opción de `Menu` (y de `menuItems` en `SidebarUser`). */
export interface MenuItem {
  /** Texto de la opción. */
  label: React.ReactNode;
  /** Al elegirla. */
  onSelect?: () => void;
  /** Si es un enlace. */
  href?: string;
  /** Icono a la izquierda. */
  icon?: React.ReactNode;
  /** Acción destructiva (en rojo). */
  danger?: boolean;
  disabled?: boolean;
}

export interface MenuProps {
  /** Opciones del menú. */
  items: MenuItem[];
  /** Botón que lo abre. Por defecto un botón "⋮" con el texto accesible de `label`. */
  trigger?: React.ReactElement;
  /** Texto accesible del botón por defecto (por defecto "Más opciones"). */
  label?: string;
  /** Alineación del panel respecto al botón: end (por defecto, bordes derechos) o start (bordes izquierdos). */
  align?: "start" | "end";
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["menu"]>;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

// Separación entre el botón y el panel, y margen mínimo con los bordes de la ventana.
const GAP = 6;
const MARGIN = 8;

const suscribirNada = () => () => {};

/**
 * Menú de acciones (role="menu"): ⋮ con Editar, Duplicar, Eliminar… Flechas, Inicio, Fin,
 * Enter y Escape; se cierra al elegir o al hacer clic fuera. El panel se abre en un portal
 * (`document.body`, posición fija): una tarjeta con `overflow: hidden` no lo recorta, queda
 * sobre Drawer y Modal, y se abre hacia arriba si abajo no hay lugar. Sigue al botón al
 * desplazar la página o cambiar el tamaño de la ventana, y se cierra si el botón sale de la vista.
 */
export default function Menu({
  items,
  trigger,
  label,
  align = "end",
  labels,
}: MenuProps) {
  const t = useUiMessages("menu", labels, { label });
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  // El portal necesita document: se monta después del primer render (seguro con SSR).
  const mounted = useSyncExternalStore(
    suscribirNada,
    () => true,
    () => false,
  );

  const close = useCallback((focusTrigger = true) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  }, []);
  useEscapeKey(() => close(), open);

  // Junto al botón y dentro de la ventana; hacia arriba si abajo no cabe y arriba hay más lugar.
  const place = useCallback(() => {
    const anchor = triggerRef.current ?? root.current;
    const el = panel.current;
    if (!anchor || !el) return;
    const r = anchor.getBoundingClientRect();
    const m = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom - GAP - MARGIN;
    const spaceAbove = r.top - GAP - MARGIN;
    const up = m.height > spaceBelow && spaceAbove > spaceBelow;
    const top = up ? Math.max(MARGIN, r.top - GAP - m.height) : r.bottom + GAP;
    const preferred = align === "end" ? r.right - m.width : r.left;
    const left = Math.min(
      Math.max(MARGIN, preferred),
      Math.max(MARGIN, window.innerWidth - m.width - MARGIN),
    );
    el.style.top = `${top}px`;
    el.style.left = `${left}px`;
    el.dataset.side = up ? "top" : "bottom";
  }, [align]);

  // Antes de pintar: el panel aparece ya en su lugar, sin saltos.
  useLayoutEffect(() => {
    if (open && mounted) place();
  }, [open, mounted, place, items]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (root.current?.contains(target) || panel.current?.contains(target))
        return;
      setOpen(false);
    };
    // Desplazar cualquier contenedor (captura) mueve el botón: el panel lo sigue, y se
    // cierra si el botón ya no se ve. El desplazamiento dentro del propio panel no cuenta.
    const onScroll = (event: Event) => {
      if (event.target instanceof Node && panel.current?.contains(event.target))
        return;
      const anchor = triggerRef.current ?? root.current;
      if (!anchor) return;
      const r = anchor.getBoundingClientRect();
      const outOfView =
        r.bottom < 0 ||
        r.top > window.innerHeight ||
        r.right < 0 ||
        r.left > window.innerWidth;
      if (outOfView) close(false);
      else place();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
    };
  }, [open, close, place]);

  const enabledIdx = items
    .map((it, i) => (it.disabled ? -1 : i))
    .filter((i) => i >= 0);
  const focusItem = (i: number) => itemRefs.current[i]?.focus();
  const openAndFocus = (which: "first" | "last") => {
    setOpen(true);
    requestAnimationFrame(() =>
      focusItem(
        which === "first" ? enabledIdx[0] : enabledIdx[enabledIdx.length - 1],
      ),
    );
  };

  // Escape cierra solo el menú: no llega a un Drawer o Modal que lo contenga.
  const closeOnEscape = (e: React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    close();
  };

  const triggerProps = {
    ref: (el: HTMLElement | null) => {
      triggerRef.current = el;
    },
    "aria-haspopup": "menu" as const,
    "aria-expanded": open,
    "aria-controls": open ? id : undefined,
    onClick: () => (open ? close(false) : openAndFocus("first")),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        openAndFocus("first");
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        openAndFocus("last");
      } else if (e.key === "Escape" && open) {
        closeOnEscape(e);
      }
    },
  };

  const onItemKey = (e: React.KeyboardEvent, i: number) => {
    const pos = enabledIdx.indexOf(i);
    let target: number | undefined;
    if (e.key === "ArrowDown")
      target = enabledIdx[(pos + 1) % enabledIdx.length];
    else if (e.key === "ArrowUp")
      target = enabledIdx[(pos - 1 + enabledIdx.length) % enabledIdx.length];
    else if (e.key === "Home") target = enabledIdx[0];
    else if (e.key === "End") target = enabledIdx[enabledIdx.length - 1];
    else if (e.key === "Escape") closeOnEscape(e);
    // El panel está al final de body: el foco vuelve al botón y Tab sigue desde ahí.
    else if (e.key === "Tab") close();
    if (target !== undefined) {
      e.preventDefault();
      focusItem(target);
    }
  };

  return (
    <div ref={root} className={styles.root}>
      {trigger ? (
        React.cloneElement(
          trigger as React.ReactElement<Record<string, unknown>>,
          triggerProps,
        )
      ) : (
        <button
          type="button"
          className={styles.trigger}
          aria-label={t.label}
          {...triggerProps}
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            width="18"
            height="18"
            aria-hidden="true"
          >
            <path d="M10 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm0 5.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm1.5 7a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z" />
          </svg>
        </button>
      )}
      {open &&
        mounted &&
        createPortal(
          <div
            ref={panel}
            id={id}
            role="menu"
            className={styles.menu}
            data-align={align}
          >
            {items.map((item, i) => {
              const common = {
                ref: (el: HTMLElement | null) => {
                  itemRefs.current[i] = el;
                },
                role: "menuitem",
                tabIndex: -1,
                "aria-disabled": item.disabled || undefined,
                className: cx(
                  styles.item,
                  item.danger && styles.danger,
                  item.disabled && styles.disabled,
                ),
                onKeyDown: (e: React.KeyboardEvent) => onItemKey(e, i),
                onClick: (e: React.MouseEvent) => {
                  if (item.disabled) {
                    e.preventDefault();
                    return;
                  }
                  item.onSelect?.();
                  close();
                },
              };
              const body = (
                <>
                  {item.icon && (
                    <span className={styles.icon} aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                </>
              );
              return item.href ? (
                <a key={i} href={item.href} {...common}>
                  {body}
                </a>
              ) : (
                <button key={i} type="button" {...common}>
                  {body}
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
