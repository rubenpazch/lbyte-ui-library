import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

/** Separación entre el campo y la lista, y margen mínimo con el borde de la pantalla (px). */
const GAP = 4;
const MARGIN = 8;
/** Alto mínimo de la lista cuando no cabe en ningún lado (px). */
const MIN_HEIGHT = 96;

/** Si algo del campo se ve: ni fuera de la pantalla ni tapado por un contenedor que se desplaza. */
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
 * Coloca la lista junto a su campo, por encima de todo: ni un Modal, ni un Drawer, ni una tabla
 * con desplazamiento la recortan.
 *
 * Usa la capa superior del navegador (Popover API) en vez de un portal a `body`: la lista sigue
 * dentro del diálogo, y un lector de pantalla la encuentra aunque este sea `aria-modal`. En un
 * navegador sin Popover queda con posición fija, que tampoco recorta un contenedor con scroll.
 */
export function useListaFlotante({
  open,
  anchorRef,
  listRef,
  position,
  maxHeight,
  onAnchorHidden,
}: {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  listRef: RefObject<HTMLElement | null>;
  position: "bottom" | "top";
  maxHeight: string;
  /** El campo dejó de verse al desplazar lo que lo contiene. */
  onAnchorHidden: () => void;
}) {
  const hidden = useRef(onAnchorHidden);
  useLayoutEffect(() => {
    hidden.current = onAnchorHidden;
  });

  const place = useCallback(() => {
    const anchor = anchorRef.current;
    const list = listRef.current;
    if (!anchor || !list) return;
    const a = anchor.getBoundingClientRect();
    // Sin medidas (jsdom, un campo oculto) no hay dónde colocarla
    if (!a.width && !a.height) return;

    // El teclado del teléfono tapa parte de la pantalla: cuenta solo lo que se ve
    const view = window.visualViewport;
    const viewTop = view?.offsetTop ?? 0;
    const viewBottom = viewTop + (view?.height ?? window.innerHeight);
    const below = viewBottom - a.bottom - GAP - MARGIN;
    const above = a.top - viewTop - GAP - MARGIN;

    // Su alto natural se mide sin el límite anterior, y sin perder dónde iba el desplazamiento
    const options = list.querySelector<HTMLElement>('[role="listbox"]');
    const scrolled = options?.scrollTop ?? 0;
    list.style.width = `${a.width}px`;
    list.style.maxHeight = maxHeight;
    const height = list.offsetHeight;

    const up =
      position === "top"
        ? height <= above || above >= below
        : height > below && above > below;
    const room = Math.max(up ? above : below, MIN_HEIGHT);
    if (height > room) list.style.maxHeight = `${room}px`;
    if (options) options.scrollTop = scrolled;

    list.style.left = `${a.left}px`;
    list.style.top = `${up ? a.top - GAP - Math.min(height, room) : a.bottom + GAP}px`;
    list.dataset.side = up ? "top" : "bottom";
  }, [anchorRef, listRef, position, maxHeight]);

  // Antes de pintar, y en cada cambio: al filtrar cambia el alto de la lista
  useLayoutEffect(() => {
    if (!open) return;
    const list = listRef.current;
    if (list && typeof list.showPopover === "function") {
      if (!list.hasAttribute("popover")) {
        list.setAttribute("popover", "manual");
        list.showPopover();
      }
    }
    place();
  });

  useEffect(() => {
    if (!open) return;
    // En captura: se desplace lo que se desplace (la página, el cuerpo de un Modal, una tabla)
    const onScroll = (event: Event) => {
      if (
        event.target instanceof Node &&
        listRef.current?.contains(event.target)
      )
        return;
      if (anchorRef.current && !isInView(anchorRef.current)) hidden.current();
      else place();
    };
    // Lo demás que mueve al campo no avisa: un mensaje que aparece arriba, la animación de un Drawer
    let last = "";
    let frame = requestAnimationFrame(function follow() {
      const r = anchorRef.current?.getBoundingClientRect();
      const now = r ? `${r.left} ${r.top} ${r.width} ${r.height}` : "";
      if (last && now !== last) place();
      last = now;
      frame = requestAnimationFrame(follow);
    });
    const view = window.visualViewport;
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", place);
    view?.addEventListener("resize", place);
    view?.addEventListener("scroll", place);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", place);
      view?.removeEventListener("resize", place);
      view?.removeEventListener("scroll", place);
    };
  }, [open, place, anchorRef, listRef]);
}
