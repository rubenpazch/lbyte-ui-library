import React, { createContext, useContext, useMemo } from "react";
import { es, type UiMessages, type UiMessageSection } from "./es";
import { en } from "./en";

/** Idiomas con diccionario completo. */
export type UiLocale = "es" | "en";

/** Ajustes de textos por sección, para `UiLocaleProvider` (`messages`). */
export type UiMessagesOverrides = {
  [K in UiMessageSection]?: Partial<UiMessages[K]>;
};

const DICCIONARIOS: Record<UiLocale, UiMessages> = { es, en };

/** Formato regional por defecto de cada idioma (números, fechas, orden). */
const INTL_POR_DEFECTO: Record<UiLocale, string> = {
  es: "es-PE",
  en: "en-US",
};

/** Formato regional sin proveedor: el de Perú. */
export const DEFAULT_INTL_LOCALE = INTL_POR_DEFECTO.es;

interface UiLocaleContextValue {
  locale: UiLocale;
  intlLocale: string;
  messages?: UiMessagesOverrides;
}

// Sin proveedor: castellano y formato peruano, como siempre.
const UiLocaleContext = createContext<UiLocaleContextValue>({
  locale: "es",
  intlLocale: INTL_POR_DEFECTO.es,
});

/** Props de `UiLocaleProvider`. */
export interface UiLocaleProviderProps {
  /** Idioma de los textos de la librería. Por defecto `"es"`. */
  locale?: UiLocale;
  /**
   * Etiqueta BCP 47 para `Intl` (números, fechas y orden alfabético):
   * `"es-PE"` o `"en-US"` por defecto según `locale`. P. ej. `"en-GB"`.
   */
  intlLocale?: string;
  /**
   * Cambia textos para toda la app sin pasar `labels` en cada uso:
   * `{ drawer: { close: "Dismiss" } }`. La prop `labels` de un componente gana.
   */
  messages?: UiMessagesOverrides;
  children: React.ReactNode;
}

/**
 * Idioma de los componentes de la librería. Envuelve la app una vez:
 *
 * ```tsx
 * <UiLocaleProvider locale="en">
 *   <App />
 * </UiLocaleProvider>
 * ```
 *
 * Prioridad de cada texto: prop `labels` del componente > `messages` del proveedor >
 * diccionario del idioma. Sin proveedor, todo queda en castellano (`es-PE`).
 */
export function UiLocaleProvider({
  locale = "es",
  intlLocale,
  messages,
  children,
}: UiLocaleProviderProps) {
  const value = useMemo<UiLocaleContextValue>(
    () => ({
      locale,
      intlLocale: intlLocale ?? INTL_POR_DEFECTO[locale] ?? INTL_POR_DEFECTO.es,
      messages,
    }),
    [locale, intlLocale, messages],
  );
  return (
    <UiLocaleContext.Provider value={value}>
      {children}
    </UiLocaleContext.Provider>
  );
}

/** Idioma activo y su etiqueta para `Intl`. */
export function useUiLocale(): { locale: UiLocale; intlLocale: string } {
  const { locale, intlLocale } = useContext(UiLocaleContext);
  return { locale, intlLocale };
}

/** Quita las claves con `undefined` para que no tapen al diccionario. */
const definidos = <T extends object>(obj?: Partial<T>): Partial<T> => {
  if (!obj) return {};
  const out: Partial<T> = {};
  for (const [clave, valor] of Object.entries(obj))
    if (valor !== undefined) (out as Record<string, unknown>)[clave] = valor;
  return out;
};

/**
 * Textos de una sección para el idioma activo, con los ajustes del proveedor y
 * los del componente encima. Se aplican en orden; cada capa gana a la anterior
 * y las claves `undefined` no tapan nada:
 *
 * ```tsx
 * // labels: la prop uniforme; { close: closeLabel }: una prop vieja que sigue funcionando
 * const t = useUiMessages("drawer", labels, { close: closeLabel });
 * <button aria-label={t.close}>…
 * ```
 */
export function useUiMessages<K extends UiMessageSection>(
  section: K,
  ...overrides: Array<Partial<UiMessages[K]> | undefined>
): UiMessages[K] {
  const { locale, messages } = useContext(UiLocaleContext);
  const base = (DICCIONARIOS[locale] ?? es)[section];
  return Object.assign(
    {},
    base,
    definidos(messages?.[section]),
    ...overrides.map((o) => definidos(o)),
  ) as UiMessages[K];
}

/**
 * Idioma de la librería que corresponde a una etiqueta cualquiera:
 * `uiLocaleOf("es-PE")` → `"es"`, `uiLocaleOf("en-GB")` → `"en"`. Otros idiomas → `"en"`.
 */
export const uiLocaleOf = (tag: string): UiLocale =>
  /^es\b/i.test(tag) ? "es" : "en";

/** Diccionario completo de un idioma (para leer textos fuera de un componente). */
export const getUiMessages = (locale: UiLocale = "es"): UiMessages =>
  DICCIONARIOS[locale] ?? es;

/**
 * Reemplaza los marcadores `{nombre}` de un texto:
 * `formatMessage("Página {page}", { page: 3 })` → `"Página 3"`.
 */
export const formatMessage = (
  template: string,
  values: Record<string, string | number> = {},
): string =>
  template.replace(/\{(\w+)\}/g, (marcador, clave) =>
    clave in values ? String(values[clave]) : marcador,
  );
