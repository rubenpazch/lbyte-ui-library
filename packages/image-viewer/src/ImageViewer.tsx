import React, { useCallback, useEffect, useRef, useState } from "react";
import { uiMessagesEs, useUiMessages } from "@rubenpazch/shared";
import { createPortal } from "react-dom";
import {
  ChevronIcon,
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "@rubenpazch/icons";
import styles from "./ImageViewer.module.css";

/** Una imagen de `ImageViewer`. */
export interface ImageViewerItem {
  /** Identificador estable (clave de React). Si falta, se usa la posición. */
  id?: string | number;
  /**
   * URL de la imagen. Si todavía no está (p. ej. se pide con la sesión y se
   * convierte en `blob:`), se muestra "Cargando…" hasta que llegue.
   */
  src?: string;
  /** Texto de la imagen: título en la barra y texto alternativo. */
  caption: string;
  /** `"error"` muestra el aviso de que no se pudo cargar. */
  status?: "loading" | "error";
}

/** Textos de `ImageViewer`. */
export interface ImageViewerLabels {
  /** Nombre del diálogo, con `{name}` (el `caption`). */
  title: string;
  /** Contador con `{current}` y `{total}`. */
  counter: string;
  close: string;
  download: string;
  openInNewTab: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  previous: string;
  next: string;
  loading: string;
  loadFailed: string;
  hintTouch: string;
  hintMouse: string;
}

/** Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos. */
export const DEFAULT_IMAGE_VIEWER_LABELS: ImageViewerLabels =
  uiMessagesEs.imageViewer;

export interface ImageViewerProps {
  /** Imágenes que se pueden recorrer. */
  images: ImageViewerItem[];
  /** Imagen con la que abre (no controlado). */
  initialIndex?: number;
  /** Imagen visible (controlado). Úsalo junto con `onIndexChange`. */
  index?: number;
  /** Se llama al cambiar de imagen (flechas, teclado o deslizar). */
  onIndexChange?: (index: number) => void;
  /** Cierra el visor (botón, Escape). */
  onClose: () => void;
  /** Muestra "Descargar" y recibe la imagen visible. */
  onDownload?: (image: ImageViewerItem, index: number) => void;
  /** Muestra "Abrir en una pestaña nueva" (solo en pantallas anchas). */
  onOpenInNewTab?: (image: ImageViewerItem, index: number) => void;
  /** Textos de la interfaz; por defecto en español. */
  labels?: Partial<ImageViewerLabels>;
}

interface ViewState {
  scale: number;
  x: number;
  y: number;
}

interface Size {
  width: number;
  height: number;
}

interface Point {
  x: number;
  y: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const BUTTON_STEP = 1.5;
const DOUBLE_TAP_SCALE = 2.5;
const DOUBLE_TAP_MS = 300;
const TAP_SLOP_PX = 10;
const SWIPE_PX = 60;
const SNAP_TO_FIT = 1.05;
const IDENTITY: ViewState = { scale: 1, x: 0, y: 0 };

const interpolate = (
  template: string,
  values: Record<string, string | number>,
) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

// Celulares y tablets reciben instrucciones de pellizco; las computadoras, de mouse
const isTouchDevice = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(pointer: coarse)").matches;

/**
 * Mantiene la imagen ampliada cubriendo el área visible: no se puede arrastrar
 * fuera de la vista. `image` es el tamaño mostrado al 100 %, `stage` el área.
 */
export const clampView = (
  view: ViewState,
  image: Size,
  stage: Size,
): ViewState => {
  const scale = clamp(view.scale, MIN_SCALE, MAX_SCALE);
  // Cerca del 100 % (tras la rueda o un pellizco) vuelve al 100 %
  if (scale <= MIN_SCALE * SNAP_TO_FIT) return IDENTITY;
  const maxX = Math.max(0, (image.width * scale - stage.width) / 2);
  const maxY = Math.max(0, (image.height * scale - stage.height) / 2);
  return {
    scale,
    x: clamp(view.x, -maxX, maxX),
    y: clamp(view.y, -maxY, maxY),
  };
};

/**
 * Amplía a `scale` manteniendo fijo el punto bajo `anchor` (relativo al centro
 * del área), así el zoom sigue al cursor o a los dedos.
 */
export const zoomAround = (
  from: ViewState,
  scale: number,
  anchor: Point,
): ViewState => {
  const next = clamp(scale, MIN_SCALE, MAX_SCALE);
  const ratio = next / from.scale;
  return {
    scale: next,
    x: anchor.x - (anchor.x - from.x) * ratio,
    y: anchor.y - (anchor.y - from.y) * ratio,
  };
};

type Gesture =
  | {
      type: "pan";
      start: Point;
      origin: ViewState;
      moved: boolean;
      pointerType: string;
      // El dedo que queda tras un pellizco: nunca es toque ni deslizamiento
      afterPinch: boolean;
    }
  | {
      type: "pinch";
      startDistance: number;
      startMid: Point;
      origin: ViewState;
    };

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const midpoint = (a: Point, b: Point): Point => ({
  x: (a.x + b.x) / 2,
  y: (a.y + b.y) / 2,
});

/**
 * Visor de imágenes a pantalla completa con zoom, para mouse y pantalla táctil:
 * botones (+, −, 100 %), rueda del mouse, pellizco con dos dedos, doble clic o
 * doble toque, arrastrar para moverse cuando está ampliada y deslizar para
 * cambiar de imagen. Teclado: ← → cambian de imagen, + − hacen zoom, 0
 * restablece y Escape cierra (sin llegar a lo que está debajo, como un Drawer).
 */
const ImageViewer: React.FC<ImageViewerProps> = ({
  images,
  initialIndex = 0,
  index: controlledIndex,
  onIndexChange,
  onClose,
  onDownload,
  onOpenInNewTab,
  labels: labelsProp,
}) => {
  const labels = useUiMessages("imageViewer", labelsProp);
  const last = Math.max(0, images.length - 1);
  const [ownIndex, setOwnIndex] = useState(() => clamp(initialIndex, 0, last));
  const index = clamp(controlledIndex ?? ownIndex, 0, last);
  // Cada vez que cambia la imagen visible es una visita nueva, y la vista (zoom
  // y posición) guarda a qué visita pertenece: al cambiar de imagen vuelve sola
  // al 100 %, también al regresar a una ya vista (antes guardaba la imagen y,
  // de vuelta en ella sin hacer zoom en otra, recuperaba el zoom anterior).
  const [visit, setVisit] = useState({ index, number: 0 });
  if (visit.index !== index) setVisit({ index, number: visit.number + 1 });
  const [stored, setStored] = useState<{ visit: number; view: ViewState }>({
    visit: 0,
    view: IDENTITY,
  });
  const view =
    visit.index === index && stored.visit === visit.number
      ? stored.view
      : IDENTITY;
  const viewRef = useRef<{ visit: number; view: ViewState }>(stored);
  // Mientras hay un gesto, el zoom sigue al dedo sin animación
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<Gesture | null>(null);
  const lastTap = useRef<{ time: number; point: Point } | null>(null);
  const lastPointerType = useRef("mouse");
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const image = images[index];
  const hasMany = images.length > 1;
  const failed =
    image?.status === "error" || (!!image?.src && failedSrc === image.src);
  const src = image?.status === "loading" ? undefined : image?.src;

  const stageCenter = (): Point => {
    const rect = stageRef.current?.getBoundingClientRect();
    return rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: 0, y: 0 };
  };

  // Coordenadas de pantalla → relativas al centro del área
  const toStage = (point: Point): Point => {
    const center = stageCenter();
    return { x: point.x - center.x, y: point.y - center.y };
  };

  const currentView = useCallback(
    () =>
      viewRef.current.visit === visit.number ? viewRef.current.view : IDENTITY,
    [visit.number],
  );

  const setView = useCallback(
    (next: ViewState) => {
      const stage = stageRef.current;
      const img = imageRef.current;
      const clamped =
        stage && img && img.offsetWidth
          ? clampView(
              next,
              { width: img.offsetWidth, height: img.offsetHeight },
              { width: stage.clientWidth, height: stage.clientHeight },
            )
          : next.scale <= MIN_SCALE
            ? IDENTITY
            : { ...next, scale: clamp(next.scale, MIN_SCALE, MAX_SCALE) };
      viewRef.current = { visit: visit.number, view: clamped };
      setStored({ visit: visit.number, view: clamped });
    },
    [visit.number],
  );

  const zoomBy = useCallback(
    (factor: number, anchor: Point = { x: 0, y: 0 }) =>
      setView(zoomAround(currentView(), currentView().scale * factor, anchor)),
    [setView, currentView],
  );

  const reset = useCallback(() => setView(IDENTITY), [setView]);

  const go = useCallback(
    (step: number) => {
      if (!hasMany) return;
      const next = (index + step + images.length) % images.length;
      if (controlledIndex === undefined) setOwnIndex(next);
      onIndexChange?.(next);
    },
    [hasMany, index, images.length, controlledIndex, onIndexChange],
  );

  // Teclado, foco y bloqueo del desplazamiento de la página mientras está abierto
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const actions: Record<string, () => void> = {
      Escape: onClose,
      ArrowRight: () => go(1),
      ArrowLeft: () => go(-1),
      "+": () => zoomBy(BUTTON_STEP),
      "=": () => zoomBy(BUTTON_STEP),
      "-": () => zoomBy(1 / BUTTON_STEP),
      "0": reset,
    };
    const onKey = (event: KeyboardEvent) => {
      const action = actions[event.key];
      if (!action) return;
      // El visor atiende la tecla y no llega a lo que está debajo
      // (Escape también cerraría un Drawer desde el que se abrió)
      event.stopPropagation();
      action();
    };
    // Fase de captura en window: corre antes que los oyentes de document
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [go, onClose, reset, zoomBy]);

  // Zoom con la rueda hacia el cursor (no pasivo: la página no se mueve)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      zoomBy(
        Math.exp(-event.deltaY * 0.002),
        toStage({ x: event.clientX, y: event.clientY }),
      );
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomBy]);

  const startPan = (point: Point, pointerType: string, afterPinch = false) => {
    gesture.current = {
      type: "pan",
      start: point,
      origin: currentView(),
      moved: false,
      pointerType,
      afterPinch,
    };
  };

  const toggleZoomAt = (client: Point) => {
    if (currentView().scale > MIN_SCALE) reset();
    else setView(zoomAround(currentView(), DOUBLE_TAP_SCALE, toStage(client)));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    lastPointerType.current = event.pointerType;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const point = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, point);

    setDragging(true);
    if (pointers.current.size === 1) {
      startPan(point, event.pointerType);
    } else if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      gesture.current = {
        type: "pinch",
        startDistance: Math.max(1, distance(a, b)),
        startMid: toStage(midpoint(a, b)),
        origin: currentView(),
      };
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, point);
    const current = gesture.current;
    if (!current) return;

    if (current.type === "pinch" && pointers.current.size >= 2) {
      const [a, b] = Array.from(pointers.current.values());
      const scale =
        current.origin.scale * (distance(a, b) / current.startDistance);
      const mid = toStage(midpoint(a, b));
      // Zoom alrededor de donde empezaron los dedos, luego los sigue
      const zoomed = zoomAround(current.origin, scale, current.startMid);
      setView({
        ...zoomed,
        x: zoomed.x + (mid.x - current.startMid.x),
        y: zoomed.y + (mid.y - current.startMid.y),
      });
      return;
    }

    if (current.type === "pan") {
      const dx = point.x - current.start.x;
      const dy = point.y - current.start.y;
      if (Math.hypot(dx, dy) > TAP_SLOP_PX) current.moved = true;
      if (currentView().scale > MIN_SCALE) {
        setView({
          ...current.origin,
          x: current.origin.x + dx,
          y: current.origin.y + dy,
        });
      }
    }
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const point = { x: event.clientX, y: event.clientY };
    const current = gesture.current;
    pointers.current.delete(event.pointerId);

    if (current?.type === "pinch") {
      // El dedo que queda sigue moviendo desde donde está
      const remaining = Array.from(pointers.current.values())[0];
      if (remaining) startPan(remaining, "touch", true);
      else {
        gesture.current = null;
        setDragging(false);
      }
      return;
    }

    gesture.current = null;
    setDragging(false);
    if (
      current?.type !== "pan" ||
      current.afterPinch ||
      event.type === "pointercancel"
    )
      return;

    const dx = point.x - current.start.x;
    const dy = point.y - current.start.y;

    // Deslizar cambia de imagen (solo al 100 %; ampliada, arrastrar la mueve)
    if (
      current.origin.scale <= MIN_SCALE &&
      Math.abs(dx) > SWIPE_PX &&
      Math.abs(dx) > Math.abs(dy)
    ) {
      go(dx < 0 ? 1 : -1);
      return;
    }

    // Doble toque (táctil o lápiz; el mouse usa onDoubleClick)
    if (current.pointerType !== "mouse" && !current.moved) {
      const now = Date.now();
      const previous = lastTap.current;
      if (
        previous &&
        now - previous.time < DOUBLE_TAP_MS &&
        distance(previous.point, point) < TAP_SLOP_PX * 3
      ) {
        lastTap.current = null;
        toggleZoomAt(point);
      } else {
        lastTap.current = { time: now, point };
      }
    }
  };

  if (!image || typeof document === "undefined") return null;

  const percent = `${Math.round(view.scale * 100)} %`;
  const zoomed = view.scale > MIN_SCALE;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={interpolate(labels.title, { name: image.caption })}
      className={styles.viewer}
      data-testid="image-viewer"
    >
      {/* Barra superior: nombre, contador y acciones */}
      <div className={styles.topBar}>
        <div className={styles.titleBlock}>
          <p className={styles.caption} title={image.caption}>
            {image.caption}
          </p>
          {hasMany && (
            <p className={styles.counter} data-testid="image-viewer-counter">
              {interpolate(labels.counter, {
                current: index + 1,
                total: images.length,
              })}
            </p>
          )}
        </div>
        {onDownload && (
          <button
            type="button"
            className={styles.toolButton}
            onClick={() => onDownload(image, index)}
            aria-label={labels.download}
            title={labels.download}
          >
            <DownloadIcon size="md" />
          </button>
        )}
        {onOpenInNewTab && (
          <button
            type="button"
            className={styles.textButton}
            onClick={() => onOpenInNewTab(image, index)}
          >
            <ExternalLinkIcon size="sm" />
            {labels.openInNewTab}
          </button>
        )}
        <button
          ref={closeRef}
          type="button"
          className={styles.toolButton}
          onClick={onClose}
          aria-label={labels.close}
          title={labels.close}
          data-testid="image-viewer-close"
        >
          <CloseIcon size="md" />
        </button>
      </div>

      {/* Área de gestos; touch-action none evita el zoom propio del navegador */}
      <div
        ref={stageRef}
        className={`${styles.stage} ${zoomed ? styles.stageZoomed : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDoubleClick={(event) => {
          // Los celulares también disparan dblclick tras el doble toque
          if (lastPointerType.current !== "mouse") return;
          toggleZoomAt({ x: event.clientX, y: event.clientY });
        }}
        data-testid="image-viewer-stage"
      >
        {failed ? (
          <p className={styles.message}>{labels.loadFailed}</p>
        ) : src ? (
          <img
            key={image.id ?? index}
            ref={imageRef}
            src={src}
            alt={image.caption}
            draggable={false}
            className={styles.image}
            onError={() => setFailedSrc(src)}
            style={{
              transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
              transition: dragging ? "none" : undefined,
            }}
          />
        ) : (
          <span
            role="status"
            aria-label={labels.loading}
            className={styles.spinner}
          />
        )}

        {hasMany && (
          <>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navPrevious}`}
              onClick={() => go(-1)}
              onPointerDown={(event) => event.stopPropagation()}
              aria-label={labels.previous}
            >
              <ChevronIcon size="md" direction="left" />
            </button>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navNext}`}
              onClick={() => go(1)}
              onPointerDown={(event) => event.stopPropagation()}
              aria-label={labels.next}
            >
              <ChevronIcon size="md" direction="right" />
            </button>
          </>
        )}
      </div>

      {/* Barra inferior: zoom, con botones del tamaño de un dedo */}
      <div className={styles.bottomBar}>
        <div className={styles.zoomGroup}>
          <button
            type="button"
            className={styles.toolButton}
            onClick={() => zoomBy(1 / BUTTON_STEP)}
            disabled={view.scale <= MIN_SCALE}
            aria-label={labels.zoomOut}
            title={labels.zoomOut}
          >
            <ZoomOutIcon size="md" />
          </button>
          <button
            type="button"
            className={styles.zoomLevel}
            onClick={reset}
            aria-label={labels.reset}
            title={labels.reset}
            data-testid="image-viewer-zoom-level"
          >
            {percent}
          </button>
          <button
            type="button"
            className={styles.toolButton}
            onClick={() => zoomBy(BUTTON_STEP)}
            disabled={view.scale >= MAX_SCALE}
            aria-label={labels.zoomIn}
            title={labels.zoomIn}
          >
            <ZoomInIcon size="md" />
          </button>
        </div>
        <p className={styles.hint}>
          {isTouchDevice() ? labels.hintTouch : labels.hintMouse}
        </p>
      </div>
    </div>,
    document.body,
  );
};

export default ImageViewer;
