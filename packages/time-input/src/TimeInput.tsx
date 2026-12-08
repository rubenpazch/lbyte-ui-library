import * as React from "react";
import { useMemo, useState } from "react";
import Autocomplete from "@rubenpazch/autocomplete";
import {
  useUiMessages,
  type SizeProp,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./TimeInput.module.css";

export interface TimeInputProps {
  /** Hora "HH:MM" (24 h), uno de `extraOptions` o "" (vacío). Lo escrito se respeta tal cual. */
  value: string;
  /** Recibe lo escrito o elegido; al salir del campo, la hora ya normalizada ("830" → "08:30"). */
  onChange: (value: string) => void;
  label?: string;
  /** Nombre accesible cuando no hay `label` visible (una celda de tabla). */
  "aria-label"?: string;
  /** Minutos entre las horas de la lista (por defecto 15). */
  step?: number;
  /** Primera hora de la lista (por defecto "00:00"). */
  min?: string;
  /** Última hora de la lista (por defecto "23:59"). */
  max?: string;
  /**
   * Valores que no son una hora y también se aceptan ("Several", "Varios"): van primero en la
   * lista y no se normalizan.
   */
  extraOptions?: string[];
  error?: string;
  warning?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  id?: string;
  name?: string;
  className?: string;
  /** `sm` (filas compactas, tablas), `md` (por defecto) o `lg`: mide lo mismo que los demás campos. */
  size?: SizeProp;
  /** Al salir del campo, después de normalizar. */
  onBlur?: () => void;
  /** Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`). */
  labels?: Partial<UiMessages["timeInput"]>;
}

const pad = (n: number) => String(n).padStart(2, "0");
const toMinutes = (time: string) => {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
};

/**
 * Lo escrito como hora "HH:MM" cuando no hay duda: "8" → "08:00", "830" → "08:30",
 * "8:30", "8.30" y "8h30" → "08:30", "1745" → "17:45". Lo demás se devuelve tal cual
 * (la app decide si es un error).
 */
export function normalizeTime(text: string): string {
  const value = text.trim();
  const parts = /^(\d{1,2})(?:\s*[:.hH]\s*(\d{2}))?$/.exec(value);
  const digits = /^(\d{3,4})$/.exec(value);
  let hours: number;
  let minutes: number;
  if (parts) {
    hours = Number(parts[1]);
    minutes = parts[2] ? Number(parts[2]) : 0;
  } else if (digits) {
    hours = Number(digits[1].slice(0, -2));
    minutes = Number(digits[1].slice(-2));
  } else {
    return value;
  }
  return hours < 24 && minutes < 60 ? `${pad(hours)}:${pad(minutes)}` : value;
}

/** Las horas de la lista, de `min` a `max` cada `step` minutos */
function timesOf(step: number, min: string, max: string) {
  const from = toMinutes(min) ?? 0;
  const to = toMinutes(max) ?? 23 * 60 + 59;
  const every = Math.max(1, Math.round(step));
  const list: string[] = [];
  for (let m = from; m <= to; m += every)
    list.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
  return list;
}

/**
 * Las horas que calzan con lo escrito: "8" o "08" → 08:00, 08:15…; "83" → 08:30…;
 * "17" → 17:00…. Con una hora completa, la lista empieza en su hora para ver las vecinas.
 */
function matching(times: string[], term: string) {
  const text = term.trim();
  if (!text) return times;
  const exact = normalizeTime(text);
  if (/^\d{2}:\d{2}$/.test(exact) && /[:.hH]|^\d{3,4}$/.test(text)) {
    const hour = exact.slice(0, 2);
    return times.filter((t) => t.slice(0, 2) >= hour);
  }
  const digits = text.replace(/\D/g, "");
  if (!digits || digits.length !== text.replace(/\s/g, "").length)
    return times.filter((t) => t.includes(text));
  return times.filter((t) => {
    const hhmm = t.replace(":", "");
    return hhmm.startsWith(digits) || hhmm.startsWith(`0${digits}`);
  });
}

/**
 * Hora con lista desplegable: se escribe ("830", "17:45") o se elige de la lista de horas cada
 * `step` minutos, que se filtra mientras se escribe. Acepta también valores que no son una hora
 * (`extraOptions`, como "Several"). Al salir del campo deja la hora como "HH:MM".
 */
const TimeInput = React.forwardRef<HTMLInputElement, TimeInputProps>(
  function TimeInput(
    {
      value,
      onChange,
      label,
      "aria-label": ariaLabel,
      step = 15,
      min = "00:00",
      max = "23:59",
      extraOptions = [],
      error,
      warning,
      hint,
      required = false,
      disabled = false,
      readOnly = false,
      id,
      name,
      className,
      size,
      onBlur,
      labels,
    },
    ref,
  ) {
    const text = useUiMessages("timeInput", labels);
    const [term, setTerm] = useState("");
    const times = useMemo(() => timesOf(step, min, max), [step, min, max]);
    const options = useMemo(() => {
      const lower = term.trim().toLowerCase();
      const extra = extraOptions.filter(
        (o) => !lower || o.toLowerCase().includes(lower),
      );
      return [...extra, ...matching(times, term)].map((t) => ({
        value: t,
        label: t,
      }));
    }, [extraOptions, times, term]);

    return (
      <Autocomplete
        ref={ref}
        className={[styles.timeInput, className].filter(Boolean).join(" ")}
        freeSolo
        clearable={false}
        highlightMatch={false}
        debounceMs={0}
        maxHeight="15rem"
        onSearch={setTerm}
        options={options}
        value={value}
        onChange={(next) => onChange(next == null ? "" : String(next))}
        onBlur={() => {
          const normal = normalizeTime(value);
          if (normal !== value) onChange(normal);
          onBlur?.();
        }}
        label={label}
        aria-label={ariaLabel}
        placeholder={text.placeholder}
        error={error}
        warning={warning}
        hint={hint}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        id={id}
        name={name}
        size={size}
      />
    );
  },
);

TimeInput.displayName = "TimeInput";

export default TimeInput;
