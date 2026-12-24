import DateInput from "@rubenpazch/date-input";
import {
  uiMessagesEs,
  parseISODate,
  toISODate,
  useUiMessages,
} from "@rubenpazch/shared";
import styles from "./DateRangePicker.module.css";

/** Rango de fechas en ISO `AAAA-MM-DD` ("" = sin fecha). */
export interface DateRange {
  /** Primer día (incluido). */
  from: string;
  /** Último día (incluido). */
  to: string;
}

/** Atajos que vienen con la librería (su texto sale del diccionario). */
export type DateRangePresetId =
  | "today"
  | "last7Days"
  | "last30Days"
  | "thisMonth"
  | "previousMonth"
  | "thisYear";

/** Un atajo de `DateRangePicker` ("Este mes"). */
export interface DateRangePreset {
  /** Texto del atajo: "Este mes". En los atajos de la librería se traduce solo. */
  label: string;
  /** Atajo de la librería: su texto se toma del idioma activo en lugar de `label`. */
  id?: DateRangePresetId;
  /** Calcula el rango a partir de "hoy" (fecha local). */
  range: (today: Date) => DateRange;
}

/** Textos de `DateRangePicker`. */
export interface DateRangePickerLabels {
  from: string;
  to: string;
  /** Error cuando "hasta" es anterior a "desde". */
  order: string;
  presets: string;
  /** Textos de los atajos de la librería. */
  today: string;
  last7Days: string;
  last30Days: string;
  thisMonth: string;
  previousMonth: string;
  thisYear: string;
}

/** Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos. */
export const DEFAULT_DATE_RANGE_LABELS: DateRangePickerLabels =
  uiMessagesEs.dateRangePicker;
const textos = uiMessagesEs.dateRangePicker;

const primerDia = (y: number, m: number) => new Date(y, m, 1);
const ultimoDia = (y: number, m: number) => new Date(y, m + 1, 0);
const rango = (a: Date, b: Date): DateRange => ({
  from: toISODate(a),
  to: toISODate(b),
});
const menos = (d: Date, dias: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() - dias);

/** Atajos habituales (fechas locales, sin corrimiento de zona horaria). */
export const DEFAULT_DATE_RANGE_PRESETS: DateRangePreset[] = [
  { id: "today", label: textos.today, range: (h) => rango(h, h) },
  {
    id: "last7Days",
    label: textos.last7Days,
    range: (h) => rango(menos(h, 6), h),
  },
  {
    id: "last30Days",
    label: textos.last30Days,
    range: (h) => rango(menos(h, 29), h),
  },
  {
    id: "thisMonth",
    label: textos.thisMonth,
    range: (h) =>
      rango(
        primerDia(h.getFullYear(), h.getMonth()),
        ultimoDia(h.getFullYear(), h.getMonth()),
      ),
  },
  {
    id: "previousMonth",
    label: textos.previousMonth,
    range: (h) =>
      rango(
        primerDia(h.getFullYear(), h.getMonth() - 1),
        ultimoDia(h.getFullYear(), h.getMonth() - 1),
      ),
  },
  {
    id: "thisYear",
    label: textos.thisYear,
    range: (h) =>
      rango(new Date(h.getFullYear(), 0, 1), new Date(h.getFullYear(), 11, 31)),
  },
];

/** true si el rango está completo y "hasta" no es anterior a "desde". */
export function rangoValido(r: DateRange): boolean {
  const a = parseISODate(r.from);
  const b = parseISODate(r.to);
  return !!a && !!b && a.getTime() <= b.getTime();
}

export interface DateRangePickerProps {
  /** Rango `{ from, to }` con fechas ISO "YYYY-MM-DD" ("" si falta alguna). */
  value: DateRange;
  /** Recibe el rango completo cada vez que cambia una de las dos fechas o se usa un atajo. */
  onChange: (range: DateRange) => void;
  /** Título del grupo (se usa como `<legend>`). */
  label?: string;
  hint?: string;
  /** Error externo; si no hay, se muestra el de orden cuando corresponde. */
  error?: string;
  /** Atajos; `false` los oculta. Por defecto: hoy, 7/30 días, este mes, mes anterior, este año. */
  presets?: DateRangePreset[] | false;
  /** Primera fecha que se puede elegir ("YYYY-MM-DD"). */
  minDate?: string;
  /** Última fecha que se puede elegir ("YYYY-MM-DD"). */
  maxDate?: string;
  required?: boolean;
  disabled?: boolean;
  /**
   * Idioma y formato de las fechas: `es` (día/mes) o `en` (mes/día). Por defecto, el de
   * `UiLocaleProvider`.
   */
  locale?: string;
  /** Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`). */
  labels?: Partial<DateRangePickerLabels>;
  /** Para pruebas: fecha que se toma como "hoy" en los atajos. */
  today?: Date;
  className?: string;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/**
 * Periodo desde/hasta con dos `DateInput` y atajos. Valida que "hasta" no sea anterior a "desde"
 * y limita cada calendario según la otra fecha.
 */
export default function DateRangePicker({
  value,
  onChange,
  label,
  hint,
  error,
  presets = DEFAULT_DATE_RANGE_PRESETS,
  minDate,
  maxDate,
  required = false,
  disabled = false,
  locale,
  labels: labelsProp,
  today,
  className,
}: DateRangePickerProps) {
  const t = useUiMessages("dateRangePicker", labelsProp);
  const textoDe = (p: DateRangePreset) => (p.id ? t[p.id] : p.label);
  const desordenado = !!value.from && !!value.to && !rangoValido(value);
  const mensaje = error || (desordenado ? t.order : undefined);
  const hoy = today ?? new Date();
  const activo = (p: DateRangePreset) => {
    const r = p.range(hoy);
    return r.from === value.from && r.to === value.to;
  };

  return (
    <fieldset className={cx(styles.group, className)} disabled={disabled}>
      {label && <legend className={styles.legend}>{label}</legend>}
      <div className={styles.fields}>
        <DateInput
          label={t.from}
          value={value.from}
          onChange={(from) => onChange({ ...value, from })}
          minDate={minDate}
          maxDate={value.to || maxDate}
          required={required}
          disabled={disabled}
          locale={locale}
        />
        <DateInput
          label={t.to}
          value={value.to}
          onChange={(to) => onChange({ ...value, to })}
          minDate={value.from || minDate}
          maxDate={maxDate}
          required={required}
          disabled={disabled}
          locale={locale}
          error={mensaje}
        />
      </div>
      {presets && presets.length > 0 && (
        <div className={styles.presets} role="group" aria-label={t.presets}>
          {presets.map((p) => (
            <button
              key={p.id ?? p.label}
              type="button"
              className={cx(styles.preset, activo(p) && styles.presetActive)}
              aria-pressed={activo(p)}
              onClick={() => onChange(p.range(hoy))}
              disabled={disabled}
            >
              {textoDe(p)}
            </button>
          ))}
        </div>
      )}
      {hint && <p className={styles.hint}>{hint}</p>}
    </fieldset>
  );
}
