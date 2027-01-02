import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

/** Tema elegido: claro, oscuro o el del sistema de la persona. */
export type UiTheme = "light" | "dark" | "system";

/** Contraste elegido: normal, alto (WCAG AAA) o el del sistema de la persona. */
export type UiContrast = "normal" | "more" | "system";

/** Clave de localStorage si no se pasa `storageKey`. */
export const DEFAULT_THEME_STORAGE_KEY = "lb-theme";

const TEMAS: readonly string[] = ["light", "dark", "system"];
const CONTRASTES: readonly string[] = ["normal", "more", "system"];
const OSCURO = "(prefers-color-scheme: dark)";
const MAS_CONTRASTE = "(prefers-contrast: more)";

/** Lo guardado si localStorage no está disponible (modo privado, cookies bloqueadas). */
const memoria = new Map<string, string>();
const oyentes = new Set<() => void>();

const leer = (clave: string): string => {
  try {
    return window.localStorage.getItem(clave) ?? memoria.get(clave) ?? "";
  } catch {
    return memoria.get(clave) ?? "";
  }
};

const guardar = (clave: string, valor: string) => {
  memoria.set(clave, valor);
  try {
    window.localStorage.setItem(clave, valor);
  } catch {
    // Queda en memoria mientras la página siga abierta.
  }
  oyentes.forEach((avisar) => avisar());
};

const cumple = (consulta: string): boolean =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia(consulta).matches;

const interpretar = (
  guardado: string,
  theme: UiTheme,
  contrast: UiContrast,
): { theme: UiTheme; contrast: UiContrast } => {
  const [t, c] = guardado.split("|");
  return {
    theme: TEMAS.includes(t) ? (t as UiTheme) : theme,
    contrast: CONTRASTES.includes(c) ? (c as UiContrast) : contrast,
  };
};

const resolver = (theme: UiTheme, contrast: UiContrast) => ({
  theme:
    theme === "system"
      ? cumple(OSCURO)
        ? ("dark" as const)
        : ("light" as const)
      : theme,
  contrast:
    contrast === "system"
      ? cumple(MAS_CONTRASTE)
        ? ("more" as const)
        : ("normal" as const)
      : contrast,
});

const aplicar = (theme: "light" | "dark", contrast: "normal" | "more") => {
  const { dataset } = document.documentElement;
  dataset.theme = theme;
  dataset.contrast = contrast;
};

/** Opciones de `applyStoredTheme` (las mismas que se pasan al proveedor). */
export interface ApplyStoredThemeOptions {
  /** Tema si la persona aún no eligió. Por defecto `"system"`. */
  defaultTheme?: UiTheme;
  /** Contraste si la persona aún no eligió. Por defecto `"system"`. */
  defaultContrast?: UiContrast;
  /** Clave de localStorage. Por defecto `"lb-theme"`. */
  storageKey?: string;
}

/**
 * Pone el tema guardado en `<html>` antes de dibujar la app, para que no se vea un destello
 * claro al abrirla en oscuro. Llámala en `main.tsx`, antes de `createRoot`.
 */
export function applyStoredTheme({
  defaultTheme = "system",
  defaultContrast = "system",
  storageKey = DEFAULT_THEME_STORAGE_KEY,
}: ApplyStoredThemeOptions = {}): void {
  if (typeof document === "undefined") return;
  const p = interpretar(leer(storageKey), defaultTheme, defaultContrast);
  const r = resolver(p.theme, p.contrast);
  aplicar(r.theme, r.contrast);
}

/** Lo que devuelve `useUiTheme`. */
export interface UiThemeValue {
  /** Lo que eligió la persona (puede ser `"system"`). */
  theme: UiTheme;
  /** Lo que eligió la persona (puede ser `"system"`). */
  contrast: UiContrast;
  /** El tema que se ve ahora. */
  resolvedTheme: "light" | "dark";
  /** El contraste que se ve ahora. */
  resolvedContrast: "normal" | "more";
  /** Cambia el tema y lo recuerda en este navegador. */
  setTheme: (theme: UiTheme) => void;
  /** Cambia el contraste y lo recuerda en este navegador. */
  setContrast: (contrast: UiContrast) => void;
}

const UiThemeContext = createContext<UiThemeValue | null>(null);

/** Props de `UiThemeProvider`. */
export interface UiThemeProviderProps extends ApplyStoredThemeOptions {
  children: React.ReactNode;
}

/**
 * Modo oscuro y alto contraste para toda la app. Pone `data-theme` y `data-contrast` en `<html>`,
 * sigue al sistema de la persona, recuerda lo que elija y lo iguala entre pestañas.
 *
 * ```tsx
 * applyStoredTheme();
 * createRoot(raiz).render(
 *   <UiThemeProvider>
 *     <App />
 *   </UiThemeProvider>,
 * );
 * ```
 */
export function UiThemeProvider({
  defaultTheme = "system",
  defaultContrast = "system",
  storageKey = DEFAULT_THEME_STORAGE_KEY,
  children,
}: UiThemeProviderProps) {
  const suscribir = useCallback((avisar: () => void) => {
    oyentes.add(avisar);
    window.addEventListener("storage", avisar);
    const consultas =
      typeof window.matchMedia === "function"
        ? [window.matchMedia(OSCURO), window.matchMedia(MAS_CONTRASTE)]
        : [];
    consultas.forEach((c) => c.addEventListener("change", avisar));
    return () => {
      oyentes.delete(avisar);
      window.removeEventListener("storage", avisar);
      consultas.forEach((c) => c.removeEventListener("change", avisar));
    };
  }, []);

  // Un texto y no un objeto: React compara la foto anterior con la nueva.
  const foto = useSyncExternalStore(
    suscribir,
    () => {
      const p = interpretar(leer(storageKey), defaultTheme, defaultContrast);
      const r = resolver(p.theme, p.contrast);
      return [p.theme, p.contrast, r.theme, r.contrast].join("|");
    },
    // En el servidor no se sabe qué prefiere la persona: claro, y al hidratar se corrige.
    () =>
      [
        defaultTheme,
        defaultContrast,
        defaultTheme === "dark" ? "dark" : "light",
        defaultContrast === "more" ? "more" : "normal",
      ].join("|"),
  );

  const value = useMemo<UiThemeValue>(() => {
    const [theme, contrast, resolvedTheme, resolvedContrast] = foto.split(
      "|",
    ) as [UiTheme, UiContrast, "light" | "dark", "normal" | "more"];
    return {
      theme,
      contrast,
      resolvedTheme,
      resolvedContrast,
      setTheme: (t) => guardar(storageKey, `${t}|${contrast}`),
      setContrast: (c) => guardar(storageKey, `${theme}|${c}`),
    };
  }, [foto, storageKey]);

  const { resolvedTheme, resolvedContrast } = value;
  useLayoutEffect(() => {
    aplicar(resolvedTheme, resolvedContrast);
  }, [resolvedTheme, resolvedContrast]);

  return (
    <UiThemeContext.Provider value={value}>{children}</UiThemeContext.Provider>
  );
}

/** Tema y contraste activos, y cómo cambiarlos. Necesita `UiThemeProvider` más arriba. */
export function useUiTheme(): UiThemeValue {
  const value = useContext(UiThemeContext);
  if (!value)
    throw new Error(
      "useUiTheme necesita <UiThemeProvider> en la raíz de la app",
    ); // textos:permitido
  return value;
}

/** Como `useUiTheme`, pero devuelve `null` si la app no usa `UiThemeProvider`. */
export function useOptionalUiTheme(): UiThemeValue | null {
  return useContext(UiThemeContext);
}
