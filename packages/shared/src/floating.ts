import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

export type FloatingSide = "top" | "bottom" | "left" | "right";

/** Opciones de `useFloatingPanel`. */
export interface FloatingPanelOptions {
  /** Si el panel está en pantalla. */
  open: boolean;
  /** El elemento junto al que se coloca (el campo, el botón). */
  anchorRef: RefObject<HTMLElement | null>;
  /** El panel. Su CSS lleva `position: fixed; inset: auto; margin: 0` y su propio borde y fondo. */
  panelRef: RefObject<HTMLElement | null>;
  /** Lado preferido (por defecto, debajo). Si no cabe ahí, pasa a otro donde quepa. */
  side?: FloatingSide;
  /**
   * Lados que se prueban, en orden, cuando no cabe en el preferido. Por defecto, solo el opuesto.
   * Si no cabe en ninguno, queda donde hay más sitio con su alto limitado: su CSS debe desplazarse.
   */
  fallbackSides?: FloatingSide[];
  /** Alineado con el inicio del elemento (por defecto) o centrado en él. */
  align?: "start" | "center";
  /** Separación con el elemento, en píxeles (por defecto 4). */
  gap?: number;
  /** El panel mide lo mismo de ancho que el elemento (listas de opciones). */
  matchWidth?: boolean;
  /** Alto máximo en CSS (`"16rem"`), aunque haya más sitio. */
  maxHeight?: string;
  /** Lo que se desplaza dentro del panel; conserva su posición al volver a medir. */
  scrollSelector?: string;
  /** Ocupa toda la pantalla (móvil): pasa por encima de todo, y su lugar lo da su CSS. */
  fullScreen?: boolean;
  /** El elemento dejó de verse al desplazar lo que lo contiene: lo normal es cerrar el panel. */
  onAnchorHidden?: () => void;
}

/** Margen mínimo con el borde de la pantalla (px). */
const MARGIN = 8;
/** Alto mínimo del panel cuando no cabe en ningún lado (px). */
const MIN_HEIGHT = 96;

const OPPOSITE: Record<FloatingSide, FloatingSide> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

/** Si algo se ve: ni fuera de la pantalla ni tapado por un contenedor que se desplaza. */
const isInView = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  const outside = (top: number, right: number, bottom: number, left: number) =>
    r.bottom <= top || r.top >= bottom || r.right <= left || r.left >= right;
  if (outside(0, window.innerWidth, window.innerHeight, 0)) return false;
  for (
    let parent = el.parentElement;
    parent && parent !== document.body;
    parent = parent.parentElement
  ) {
    const { overflowX, overflowY } = getComputedStyle(parent);
    if (overflowX === "visible" && overflowY === "visible") continue;
    const p = parent.getBoundingClientRect();
    if (outside(p.top, p.right, p.bottom, p.left)) return false;
  }
  return true;
};

/**
 * Coloca un panel (lista, calendario, ayuda) junto a su elemento y por encima de todo: ni un
 * Modal, ni un Drawer, ni una tabla con desplazamiento lo recortan. Lo sigue mientras se mueve.
 *
 * Usa la capa superior del navegador (Popover API) en vez de un portal a `body`: el panel sigue
 * dentro del diálogo, y un lector de pantalla lo encuentra aunque este sea `aria-modal`. En un
 * navegador sin Popover queda con posición fija, que tampoco recorta un contenedor con scroll.
 *
 * En el panel deja, para su CSS: `data-side` (el lado donde quedó), `--lb-anchor-width` (el ancho
 * del elemento) y `--lb-anchor-x` / `--lb-anchor-y` (su centro, medido desde el panel, para una
 * flecha).
 */
export function useFloatingPanel(options: FloatingPanelOptions) {
  const { open, anchorRef, panelRef } = options;
  const latest = useRef(options);
  useLayoutEffect(() => {
    latest.current = options;
  });

  const place = useCallback(() => {
    const {
      side = "bottom",
      fallbackSides = [OPPOSITE[side]],
      align = "start",
      gap = 4,
      matchWidth,
      maxHeight = "",
      scrollSelector,
      fullScreen,
    } = latest.current;
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;
    if (fullScreen) {
      for (const p of ["left", "top", "width", "max-height"])
        panel.style.removeProperty(p);
      delete panel.dataset.side;
      return;
    }
    const a = anchor.getBoundingClientRect();
    // Sin medidas (jsdom, un campo oculto) no hay dónde colocarlo
    if (!a.width && !a.height) return;

    // El teclado del teléfono tapa parte de la pantalla: cuenta solo lo que se ve
    const visual = window.visualViewport;
    const top = (visual?.offsetTop ?? 0) + MARGIN;
    const bottom =
      (visual?.offsetTop ?? 0) +
      (visual?.height ?? window.innerHeight) -
      MARGIN;
    const left = MARGIN;
    const right =
      (document.documentElement.clientWidth || window.innerWidth) - MARGIN;

    // Su alto natural se mide sin el límite anterior, y sin perder dónde iba el desplazamiento
    const scroller = scrollSelector
      ? panel.querySelector<HTMLElement>(scrollSelector)
      : panel;
    const scrolled = scroller?.scrollTop ?? 0;
    panel.style.setProperty("--lb-anchor-width", `${a.width}px`);
    if (matchWidth) panel.style.width = `${a.width}px`;
    panel.style.maxHeight = maxHeight;
    const width = panel.offsetWidth;
    const height = panel.offsetHeight;

    const room: Record<FloatingSide, number> = {
      top: a.top - gap - top,
      bottom: bottom - a.bottom - gap,
      left: a.left - gap - left,
      right: right - a.right - gap,
    };
    const fits = (s: FloatingSide) =>
      s === "top" || s === "bottom"
        ? height <= room[s]
        : width <= room[s] && height <= bottom - top;
    // Mientras quepa no cambia de lado: el calendario no salta al pasar de mes
    const current = panel.dataset.side as FloatingSide | undefined;
    const candidates = [side, ...fallbackSides];
    const chosen =
      (current && candidates.includes(current) && fits(current)
        ? current
        : candidates.find(fits)) ?? (room.top > room.bottom ? "top" : "bottom");

    let x: number;
    let y: number;
    let shown = height;
    if (chosen === "top" || chosen === "bottom") {
      const limit = Math.max(room[chosen], MIN_HEIGHT);
      if (height > limit) {
        panel.style.maxHeight = `${limit}px`;
        shown = limit;
      }
      x = align === "center" ? a.left + (a.width - width) / 2 : a.left;
      y = chosen === "top" ? a.top - gap - shown : a.bottom + gap;
    } else {
      x = chosen === "left" ? a.left - gap - width : a.right + gap;
      y = align === "center" ? a.top + (a.height - height) / 2 : a.top;
      y = clamp(y, top, Math.max(top, bottom - height));
    }
    // Una lista del ancho de su campo va pegada a él; lo demás no se sale por los lados
    if (!matchWidth) x = clamp(x, left, Math.max(left, right - width));
    if (scroller) scroller.scrollTop = scrolled;

    panel.style.left = `${x}px`;
    panel.style.top = `${y}px`;
    panel.style.setProperty("--lb-anchor-x", `${a.left + a.width / 2 - x}px`);
    panel.style.setProperty("--lb-anchor-y", `${a.top + a.height / 2 - y}px`);
    panel.dataset.side = chosen;
  }, [anchorRef, panelRef]);

  // Antes de pintar, y en cada cambio: al filtrar o cambiar de mes cambia el alto del panel
  useLayoutEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (
      panel &&
      typeof panel.showPopover === "function" &&
      !panel.hasAttribute("popover")
    ) {
      panel.setAttribute("popover", "manual");
      panel.showPopover();
    }
    place();
  });

  useEffect(() => {
    if (!open) return;
    // En captura: se desplace lo que se desplace (la página, el cuerpo de un Modal, una tabla)
    const onScroll = (event: Event) => {
      if (
        event.target instanceof Node &&
        panelRef.current?.contains(event.target)
      )
        return;
      const { fullScreen, onAnchorHidden } = latest.current;
      if (!fullScreen && anchorRef.current && !isInView(anchorRef.current))
        onAnchorHidden?.();
      else place();
    };
    // Lo demás que mueve al elemento no avisa: un mensaje que aparece, la animación de un Drawer
    let last = "";
    let frame = requestAnimationFrame(function follow() {
      const r = anchorRef.current?.getBoundingClientRect();
      const now = r ? `${r.left} ${r.top} ${r.width} ${r.height}` : "";
      if (last && now !== last) place();
      last = now;
      frame = requestAnimationFrame(follow);
    });
    const visual = window.visualViewport;
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    visual?.addEventListener("resize", place);
    visual?.addEventListener("scroll", place);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
      visual?.removeEventListener("resize", place);
      visual?.removeEventListener("scroll", place);
    };
  }, [open, place, anchorRef, panelRef]);
}
