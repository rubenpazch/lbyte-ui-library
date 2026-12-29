import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  formatMessage,
  mergeRefs,
  normalizeSize,
  useFieldIds,
  useUiMessages,
  useUiLocale,
  DEFAULT_INTL_LOCALE,
  type SizeProp,
  type UiMessages,
} from "@rubenpazch/shared";
import type { FieldProps } from "@rubenpazch/shared";
import styles from "./MoneyInput.module.css";

export type Currency = "PEN" | "USD";

const SYMBOL: Record<Currency, string> = { PEN: "S/", USD: "US$" };

/**
 * Formatea un monto: `formatMoney(1250.5, "PEN")` -> "S/ 1,250.50". El cuarto argumento es
 * la etiqueta de `Intl` (por defecto la de Perú; dentro de un componente usa `useUiLocale()`).
 * Usa coma de miles y punto decimal (es-PE).
 */
export function formatMoney(
  amount: number | null | undefined,
  currency: Currency = "PEN",
  decimals = 2,
  intlLocale: string = DEFAULT_INTL_LOCALE,
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount))
    return "";
  const n = new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return `${SYMBOL[currency]} ${n}`;
}

const toText = (
  n: number | null | undefined,
  decimals: number,
  intlLocale: string,
) =>
  n === null || n === undefined || Number.isNaN(n)
    ? ""
    : new Intl.NumberFormat(intlLocale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(n);

/** "1,250.50" / "1250,5" / "S/ 1 250.50" -> 1250.5 ; "" -> null */
function parseAmount(text: string): number | null {
  let t = text.replace(/[^\d.,-]/g, "");
  if (!t || t === "-") return null;
  const lastComma = t.lastIndexOf(",");
  const lastDot = t.lastIndexOf(".");
  // El separador decimal es el último que aparece, si tiene 1 o 2 dígitos detrás.
  const decSep = lastComma > lastDot ? "," : ".";
  const decIdx = decSep === "," ? lastComma : lastDot;
  if (decIdx >= 0 && t.length - decIdx - 1 <= 2) {
    t = t.slice(0, decIdx).replace(/[.,]/g, "") + "." + t.slice(decIdx + 1);
  } else {
    t = t.replace(/[.,]/g, "");
  }
  const n = Number(t);
  return Number.isNaN(n) ? null : n;
}

export interface MoneyInputProps extends FieldProps {
  /** Monto actual como número (o null si está vacío). */
  value: number | null;
  /** Recibe el monto como número, o null si se borra. */
  onChange: (value: number | null) => void;
  /** PEN (por defecto, S/) o USD (US$). */
  currency?: Currency;
  /** Decimales (por defecto 2). */
  decimals?: number;
  /** Mínimo (por defecto 0). */
  min?: number;
  /** Máximo. */
  max?: number;
  /**
   * Al salir del campo, ajustar a `min`/`max` lo que se escribió (por defecto true); el campo
   * avisa qué se escribió y a cuánto se cambió. Con false el
   * monto se queda como se escribió y el campo se marca con error y dice el límite: úsalo cuando
   * el monto se cobra o se registra, para no guardar uno que nadie escribió.
   */
  clampOnBlur?: boolean;
  /** Permite montos negativos (por defecto no). */
  allowNegative?: boolean;
  /** Texto de ejemplo. */
  placeholder?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["moneyInput"]>;
  /**
   * Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que
   * TextInput y Select del mismo tamaño.
   */
  size?: SizeProp;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/**
 * Campo de monto en soles o dólares. Mientras se escribe acepta "1250.5" o "1250,5"; al salir
 * muestra "1,250.50". Devuelve siempre un número (no texto).
 */
const MoneyInput = React.forwardRef<HTMLInputElement, MoneyInputProps>(
  function MoneyInput(
    {
      value,
      onChange,
      currency = "PEN",
      decimals = 2,
      min = 0,
      max,
      clampOnBlur = true,
      allowNegative = false,
      placeholder = "0.00",
      label,
      hint,
      error: errorProp,
      warning: warningProp,
      required = false,
      disabled = false,
      id,
      name,
      className,
      labels,
      size,
    },
    ref,
  ) {
    const t = useUiMessages("moneyInput", labels);
    const { intlLocale } = useUiLocale();
    const [left, setLeft] = useState(false);
    /** El monto que se escribió y el límite por el que se cambió al salir del campo. */
    const [adjusted, setAdjusted] = useState<{
      typed: number;
      value: number;
    } | null>(null);
    // Con montos negativos permitidos, el min 0 por defecto no cuenta como límite.
    const floor = allowNegative && min === 0 ? undefined : min;
    const low = value !== null && floor !== undefined && value < floor;
    const high = value !== null && max !== undefined && value > max;
    const outOfRange = !clampOnBlur && left && (low || high);
    const limits = {
      min: toText(floor ?? null, decimals, intlLocale),
      max: toText(max ?? null, decimals, intlLocale),
    };
    const rangeText =
      floor !== undefined && max !== undefined
        ? t.outOfRange
        : low
          ? t.belowMin
          : t.aboveMax;
    const error =
      errorProp ?? (outOfRange ? formatMessage(rangeText, limits) : undefined);
    // Solo mientras siga el monto ajustado (la app puede haber puesto otro).
    const wasAdjusted = adjusted !== null && value === adjusted.value;
    const warning = wasAdjusted
      ? formatMessage(t.adjusted, {
          typed: toText(adjusted.typed, decimals, intlLocale),
          value: toText(adjusted.value, decimals, intlLocale),
        })
      : warningProp;
    const field = useFieldIds({
      id,
      name,
      required,
      error,
      warning: !error ? warning : undefined,
      hint,
    });
    const [text, setText] = useState(() => toText(value, decimals, intlLocale));
    const editing = useRef(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const [focused, setFocused] = useState(false);

    // Al enfocar, el texto cambia de "70.00" a "70" y el navegador suelta la selección: lo que se
    // escribiera se pegaba detrás (70 + 700 = 70,700). Se vuelve a seleccionar todo.
    useLayoutEffect(() => {
      if (focused) inputRef.current?.select();
    }, [focused]);

    useEffect(() => {
      if (!editing.current) setText(toText(value, decimals, intlLocale));
    }, [value, decimals, intlLocale]);

    const clamp = (n: number) => {
      let v = n;
      if (!allowNegative && v < 0) v = Math.abs(v);
      if (clampOnBlur && floor !== undefined && v < floor) v = floor;
      if (clampOnBlur && max !== undefined && v > max) v = max;
      return Number(v.toFixed(decimals));
    };

    return (
      <div
        className={cx(
          styles.field,
          { sm: styles.sizeSm, md: undefined, lg: styles.sizeLg }[
            normalizeSize(size)
          ],
          className,
        )}
        data-size={normalizeSize(size)}
      >
        {label && (
          <label htmlFor={field.inputId} className={styles.label}>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                {" "}
                *
              </span>
            )}
          </label>
        )}
        <div
          className={cx(
            styles.box,
            error && styles.invalid,
            disabled && styles.disabled,
          )}
        >
          <span className={styles.symbol} aria-hidden="true">
            {SYMBOL[currency]}
          </span>
          <input
            ref={mergeRefs(inputRef, ref)}
            {...field.controlProps}
            aria-label={
              label ? undefined : currency === "PEN" ? t.amountPEN : t.amountUSD
            }
            name={name}
            required={required}
            disabled={disabled}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder={placeholder}
            value={text}
            className={styles.input}
            onFocus={() => {
              editing.current = true;
              setFocused(true);
              // Sin separadores de miles para editar cómodo.
              setText(
                value === null || value === undefined ? "" : String(value),
              );
            }}
            onChange={(e) => {
              const raw = allowNegative
                ? e.target.value
                : e.target.value.replace(/-/g, "");
              setText(raw);
              setAdjusted(null);
              const n = parseAmount(raw);
              onChange(n === null ? null : n);
            }}
            onBlur={() => {
              editing.current = false;
              setLeft(true);
              setFocused(false);
              const n = parseAmount(text);
              if (n === null) {
                setText("");
                if (value !== null) onChange(null);
                return;
              }
              const v = clamp(n);
              // Redondear a los decimales del campo no es un ajuste.
              const outside =
                clampOnBlur &&
                ((floor !== undefined && n < floor) ||
                  (max !== undefined && n > max));
              setAdjusted(outside ? { typed: n, value: v } : null);
              setText(toText(v, decimals, intlLocale));
              if (v !== value) onChange(v);
            }}
          />
          <span className={styles.code} aria-hidden="true">
            {currency}
          </span>
        </div>
        {error && (
          <p id={field.errorId} className={styles.error} role="alert">
            {error}
          </p>
        )}
        {!error && warning && (
          <p
            id={field.warningId}
            className={styles.warning}
            role={wasAdjusted ? "status" : undefined}
          >
            {warning}
          </p>
        )}
        {hint && (
          <p id={field.hintId} className={styles.hint}>
            {hint}
          </p>
        )}
      </div>
    );
  },
);

MoneyInput.displayName = "MoneyInput";

export default MoneyInput;
