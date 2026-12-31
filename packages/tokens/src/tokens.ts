/**
 * Lbyte design tokens as typed JavaScript values.
 *
 * These mirror the CSS custom properties in `tokens.css` and exist for
 * consumers that style with inline objects instead of CSS (for example the
 * single-spa microfrontends). Keep this file in sync with tokens.css.
 */

/** Familias de letra (`sans`, `mono`). */
export const fontFamily = {
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  mono: 'ui-monospace, "SFMono-Regular", "Menlo", "Consolas", monospace',
} as const;

/** Tamaños de letra. */
export const fontSize = {
  "2xs": "0.6875rem",
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  h1: "1.875rem",
  h2: "1.5rem",
  h3: "1.25rem",
  h4: "1.125rem",
  h5: "1rem",
  h6: "0.875rem",
  body: "1rem",
  small: "0.875rem",
} as const;

/** Pesos de letra. */
export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

/** Interlineados: uno por tamaño (`fontSize.sm` va con `lineHeight.sm`) y cuatro para cambiarlo a propósito. */
export const lineHeight = {
  "2xs": 1.4545,
  xs: 1.3333,
  sm: 1.4286,
  md: 1.5,
  lg: 1.5556,
  xl: 1.4,
  "2xl": 1.3333,
  "3xl": 1.2,
  "4xl": 1.1111,
  "5xl": 1,
  tight: 1.15,
  snug: 1.3,
  normal: 1.5,
  relaxed: 1.7,
} as const;

/** Espacio entre letras. */
export const letterSpacing = {
  tight: "-0.01em",
  normal: "0",
  wide: "0.04em",
} as const;

/** Colores como valores fijos (tema claro): no cambian con el tema oscuro ni con la marca; en CSS usa `var(--lb-color-*)`. */
export const color = {
  neutral: {
    50: "#f8fafc",
    100: "#f1f5f9",
    200: "#e2e8f0",
    300: "#cbd5e1",
    400: "#94a3b8",
    500: "#596980",
    600: "#475569",
    700: "#334155",
    800: "#1e293b",
    900: "#0f172a",
  },
  brand: "#2563eb",
  primary: "#2563eb",
  primaryHover: "#1f53c5",
  primaryForeground: "#ffffff",
  success: "#15803d",
  successForeground: "#ffffff",
  warning: "#b45309",
  warningForeground: "#ffffff",
  danger: "#dc2626",
  dangerForeground: "#ffffff",
  info: "#0369a1",
  infoForeground: "#ffffff",
  accent: {
    blue: {
      subtle: "#eff6ff",
      border: "#bfdbfe",
      accent: "#3b82f6",
      strong: "#1d4ed8",
    },
    amber: {
      subtle: "#fef3c7",
      border: "#fde68a",
      accent: "#ca8a04",
      strong: "#854d0e",
    },
    emerald: {
      subtle: "#ecfdf5",
      border: "#a7f3d0",
      accent: "#10b981",
      strong: "#047857",
    },
    red: {
      subtle: "#fef2f2",
      border: "#fecaca",
      accent: "#ef4444",
      strong: "#b91c1c",
    },
    violet: {
      subtle: "#faf5ff",
      border: "#e9d5ff",
      accent: "#a855f7",
      strong: "#7e22ce",
    },
    indigo: {
      subtle: "#eef2ff",
      border: "#c7d2fe",
      accent: "#6366f1",
      strong: "#4338ca",
    },
    orange: {
      subtle: "#fff7ed",
      border: "#fed7aa",
      accent: "#f97316",
      strong: "#9a3412",
    },
    pink: {
      subtle: "#fdf2f8",
      border: "#fbcfe8",
      accent: "#ec4899",
      strong: "#be185d",
    },
  },
  background: "#ffffff",
  foreground: "#0f172a",
  muted: "#f1f5f9",
  mutedForeground: "#596980",
  border: "#e2e8f0",
  ring: "#2563eb",
  link: "#2563eb",
  linkHover: "#1f53c5",
  overlay: "rgb(15 23 42 / 0.45)",
  onDark: "#ffffff",
  media: "#0f172a",
} as const;

/** Escala de espacios. */
export const space = {
  0: "0",
  "0-5": "0.125rem",
  1: "0.25rem",
  "1-5": "0.375rem",
  2: "0.5rem",
  "2-5": "0.625rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
} as const;

/** Radios de borde. */
export const radius = {
  sm: "0.25rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.5rem",
  full: "9999px",
} as const;

/** Altura de los campos de formulario por tamaño (borde incluido): iguales entre componentes */
export const controlHeight = {
  sm: "2.125rem",
  md: "2.75rem",
  lg: "3.5rem",
} as const;

/** Sombras. */
export const shadow = {
  sm: "0 1px 2px rgba(15, 23, 42, 0.08)",
  md: "0 8px 20px rgba(15, 23, 42, 0.08)",
  lg: "0 12px 30px rgba(15, 23, 42, 0.12)",
} as const;

/** Duración de las transiciones: `fast` (color), `base` (campos y botones), `slow` (algo que se mueve) y `slower` (un panel que entra). */
export const duration = {
  fast: "120ms",
  base: "150ms",
  slow: "200ms",
  slower: "300ms",
} as const;

/** Curva de todas las transiciones. */
export const ease = "cubic-bezier(0.4, 0, 0.2, 1)";

/** Capas (`z-index`), de abajo hacia arriba. */
export const zIndex = {
  header: 20,
  nav: 30,
  banner: 40,
  panel: 50,
  "skip-link": 100,
  modal: 1000,
  menu: 1050,
  tooltip: 1100,
  toast: 1200,
  blocking: 9998,
} as const;

/** Opacidad por estado. */
export const opacity = { disabled: 0.6 } as const;

/** Todos los tokens en un solo objeto. */
export const tokens = {
  fontFamily,
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  color,
  space,
  radius,
  controlHeight,
  shadow,
  duration,
  ease,
  zIndex,
  opacity,
} as const;

export type Tokens = typeof tokens;

/** Reference a CSS custom property by token name, e.g. cssVar("color-primary"). */
export function cssVar(name: string): string {
  return `var(--lb-${name})`;
}
