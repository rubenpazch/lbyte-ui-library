import React from "react";
import { normalizeSize } from "@rubenpazch/shared";
import type { SizeProp } from "@rubenpazch/shared";
import styles from "./Select.module.css";

/** Una opción de `Select`. */
export interface SelectOption {
  /** Valor que recibe la app al elegirla. */
  value: string;
  label: string;
}

export interface SelectProps {
  label?: string;
  /**
   * Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace…
   * No va dentro del `<label>`.
   */
  labelAction?: React.ReactNode;
  /** `value` de la opción elegida; "" muestra el `placeholder`. */
  value: string;
  /** Recibe el `value` de la opción elegida, no el evento. */
  onChange: (value: string) => void;
  /** Opciones `{ value, label }`, en el orden en que se muestran. */
  options: SelectOption[];
  placeholder?: string;
  /** Texto de ayuda bajo el campo. */
  hint?: string;
  error?: string;
  /** Advertencia que no bloquea el envío; no se muestra si hay `error`. */
  warning?: string;
  onBlur?: (event: React.FocusEvent<HTMLSelectElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLSelectElement>) => void;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  className?: string;
  /** Tamaño: sm (en filas compactas, p. ej. dentro de un panel), md (por defecto) o lg; también small, medium, large. */
  size?: SelectSize;
  /**
   * Nombre accesible cuando no hay `label` visible (p. ej. en una fila o una celda donde la
   * columna ya dice qué es). Con `label`, manda la etiqueta.
   */
  "aria-label"?: string;
}

export type SelectSize = SizeProp;

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

/**
 * Lista desplegable nativa (`<select>`) con etiqueta, ayuda, advertencia y error. Para
 * listas largas, con búsqueda o con datos del servidor, usa Autocomplete.
 */
const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    labelAction,
    value,
    onChange,
    options,
    placeholder,
    hint,
    error,
    warning,
    "aria-label": ariaLabel,
    onBlur,
    onFocus,
    required = false,
    disabled = false,
    id,
    name,
    className,
    size,
  },
  ref,
) {
  const normalizedSize = normalizeSize(size);
  const sizeClass = {
    sm: styles.sizeSm,
    md: undefined,
    lg: styles.sizeLg,
  }[normalizedSize];
  const generatedId = React.useId();
  const selectId = id ?? name ?? generatedId;
  const errorId = `${selectId}-error`;
  const hintId = `${selectId}-ayuda`;
  const warningId = `${selectId}-advertencia`;
  const shownWarning = !error ? warning : undefined;
  const describedBy =
    [hint && hintId, error && errorId, shownWarning && warningId]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={classNames(styles.field, className)}>
      {label &&
        (() => {
          const labelEl = (
            <label htmlFor={selectId} className={styles.label}>
              {label}
              {required && (
                <span className={styles.required} aria-hidden="true">
                  {" "}
                  *
                </span>
              )}
            </label>
          );
          return labelAction ? (
            <div className={styles.labelRow}>
              {labelEl}
              <span className={styles.labelAction}>{labelAction}</span>
            </div>
          ) : (
            labelEl
          );
        })()}

      <select
        ref={ref}
        id={selectId}
        name={name}
        className={classNames(
          styles.select,
          sizeClass,
          error && styles.selectError,
          shownWarning && styles.selectWarning,
        )}
        value={value}
        data-size={normalizedSize}
        required={required}
        disabled={disabled}
        aria-label={label ? undefined : ariaLabel}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        onFocus={onFocus}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}
      {shownWarning && (
        <p id={warningId} className={styles.warning}>
          {shownWarning}
        </p>
      )}
    </div>
  );
});

export default Select;
