import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import {
  ToastBanner,
  type ToastAction,
  type ToastItem,
  type ToastType,
} from "./Toast";
import styles from "./Toast.module.css";

/** Opciones de cada aviso de `useToast()`. */
export interface ToastOptions {
  /** Título opcional en negrita. */
  title?: string;
  /** Milisegundos hasta cerrarse solo (0 = no se cierra solo). Por defecto según el tipo. */
  duration?: number;
  /** Botón de acción (p. ej. "Deshacer"). */
  action?: ToastAction;
}

/** Lo que devuelve `useToast()`. */
export interface ToastApi {
  /** Resultado correcto de una acción ("Usuario guardado"). */
  exito: (mensaje: string, opciones?: ToastOptions) => string;
  /** Error devuelto por el servidor o de red. */
  error: (mensaje: string, opciones?: ToastOptions) => string;
  /** Algo salió, pero con un detalle a revisar. */
  aviso: (mensaje: string, opciones?: ToastOptions) => string;
  /** Información neutra. */
  info: (mensaje: string, opciones?: ToastOptions) => string;
  /** Forma general; devuelve el id del toast. */
  mostrar: (
    toast: { type: ToastType; message: string } & ToastOptions,
  ) => string;
  /** Cierra un toast por id. */
  cerrar: (id: string) => void;
}

/** Duración por defecto: los errores se quedan más tiempo para poder leerlos. */
const DURACION: Record<ToastType, number> = {
  success: 4000,
  info: 5000,
  default: 5000,
  warning: 6000,
  error: 8000,
};
/** Máximo de toasts visibles a la vez (los más antiguos se descartan). */
const MAXIMO = 3;

const Contexto = createContext<ToastApi | null>(null);
/** Lista de toasts, para pintarlos donde el layout quiera con <ToastRegion>. */
const Estado = createContext<{
  toasts: ToastItem[];
  cerrar: (id: string) => void;
  closeAriaLabel: string;
} | null>(null);

export interface ToastProviderProps {
  children: React.ReactNode;
  /**
   * `floating` (por defecto): flotan arriba a la derecha.
   * `inline`: no se pintan aquí; el layout pone `<ToastRegion />` en su sitio
   * (AppShell lo hace como una franja sobre su cabecera, sin tapar el menú ni empujar el contenido).
   */
  placement?: "floating" | "inline";
  /** Distancia desde arriba en modo `floating`. */
  offsetTop?: string;
  /** Texto accesible del botón ×. @deprecated Usa `labels.close`. */
  closeAriaLabel?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["toast"]>;
}

/**
 * Mensajes del servidor dentro de la app (usuario con sesión). `AppShell` ya lo incluye y los
 * muestra como una franja sobre su cabecera; úsalo directamente solo en un layout propio.
 *
 * En pantallas públicas (login, registro, recuperación) NO se usa: ahí el mensaje va junto al
 * formulario. Por eso `useToast()` falla fuera de un proveedor.
 */
export function ToastProvider({
  children,
  placement = "floating",
  offsetTop,
  closeAriaLabel: closeAriaLabelProp,
  labels,
}: ToastProviderProps) {
  const closeAriaLabel = useUiMessages("toast", labels, {
    close: closeAriaLabelProp,
  }).close;
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const siguiente = useRef(0);

  const cerrar = useCallback(
    (id: string) => setToasts((t) => t.filter((x) => x.id !== id)),
    [],
  );

  const mostrar = useCallback<ToastApi["mostrar"]>(
    ({ type, message, title, duration, action }) => {
      const id = `toast-${++siguiente.current}`;
      setToasts((t) => [
        // El mismo mensaje no se apila (doble clic, reintentos).
        ...t
          .filter((x) => !(x.message === message && x.type === type))
          .slice(-(MAXIMO - 1)),
        {
          id,
          type,
          message,
          title,
          action,
          duration: duration ?? DURACION[type],
        },
      ]);
      return id;
    },
    [],
  );

  const api = useMemo<ToastApi>(
    () => ({
      mostrar,
      cerrar,
      exito: (message, o) => mostrar({ type: "success", message, ...o }),
      error: (message, o) => mostrar({ type: "error", message, ...o }),
      aviso: (message, o) => mostrar({ type: "warning", message, ...o }),
      info: (message, o) => mostrar({ type: "info", message, ...o }),
    }),
    [mostrar, cerrar],
  );

  const estado = useMemo(
    () => ({ toasts, cerrar, closeAriaLabel }),
    [toasts, cerrar, closeAriaLabel],
  );

  return (
    <Contexto.Provider value={api}>
      <Estado.Provider value={estado}>
        {children}
        {placement === "floating" && (
          <div
            className={styles.region}
            style={
              offsetTop
                ? ({
                    "--lb-toast-offset-top": offsetTop,
                  } as React.CSSProperties)
                : undefined
            }
          >
            <ToastBanner
              toasts={toasts}
              onClose={cerrar}
              closeAriaLabel={closeAriaLabel}
            />
          </div>
        )}
      </Estado.Provider>
    </Contexto.Provider>
  );
}

/** Props de `ToastRegion`. */
export interface ToastRegionProps {
  /**
   * `flow` (por defecto): en el flujo del layout, donde se ponga. `band`: una franja de borde a borde
   * arriba de todo (cabecera, paneles y diálogos) que no empuja el contenido. Es la de AppShell.
   * Fuera de él, `--lb-page-left` le dice dónde empieza el contenido, para no tapar el menú.
   */
  variant?: "flow" | "band";
  className?: string;
}

/** Pinta los toasts de un `ToastProvider placement="inline"` en el lugar del layout donde se ponga. */
export function ToastRegion({ variant = "flow", className }: ToastRegionProps) {
  const estado = useContext(Estado);
  if (!estado || estado.toasts.length === 0) return null;
  return (
    <div
      className={[variant === "band" ? styles.band : styles.inline, className]
        .filter(Boolean)
        .join(" ")}
    >
      <ToastBanner
        toasts={estado.toasts}
        onClose={estado.cerrar}
        closeAriaLabel={estado.closeAriaLabel}
      />
    </div>
  );
}

/**
 * `const toast = useToast(); toast.exito("Guardado"); toast.error(err.message);`
 * Solo dentro de la app (AppShell o ToastProvider). En el login usa un mensaje en el formulario.
 */
export function useToast(): ToastApi {
  const api = useContext(Contexto);
  if (!api) {
    throw new Error(
      // textos:permitido (mensaje para quien programa, no para el usuario)
      "useToast() necesita <ToastProvider> (AppShell ya lo incluye). En pantallas públicas como el login, muestra el mensaje en el formulario en vez de un toast.",
    );
  }
  return api;
}
