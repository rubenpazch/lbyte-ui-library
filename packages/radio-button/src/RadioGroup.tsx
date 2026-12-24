import React from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import RadioButton, { RadioSize, RadioVariant } from "./RadioButton";
import styles from "./RadioGroup.module.css";

export type RadioGroupOrientation = "vertical" | "horizontal";

/** Una opción de `RadioGroup`. */
export interface RadioOption {
  label: string;
  /** Valor que recibe la app al elegirla. */
  value: string;
  /** Segunda línea con más detalle. */
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** `name` común de los radios del grupo. */
  name: string;
  /** Opciones `{ label, value, description?, disabled? }`. */
  options: RadioOption[];
  /** `value` de la opción elegida (controlado); undefined si ninguna. */
  value?: string;
  /** Recibe el `value` de la opción elegida. */
  onChange: (value: string) => void;
  /** Opciones una debajo de otra (vertical, por defecto) o en fila (horizontal). */
  orientation?: RadioGroupOrientation;
  /** Tamaño de las opciones: sm, md (por defecto) o lg. */
  size?: RadioSize;
  /** Color de la opción elegida: default, primary, success, warning o danger. */
  variant?: RadioVariant;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  /** Texto de ayuda bajo el grupo. */
  hint?: string;
  /** Etiqueta del grupo (alias de `groupLabel`). */
  label?: string;
  id?: string;
  className?: string;
  /** Muestra bajo el grupo la opción elegida ("Seleccionado: Efectivo"). */
  showSelectedLabel?: boolean;
  /** Texto antes de la opción elegida; equivale a `labels.selected`. */
  selectedLabelText?: string;
  /** Etiqueta del grupo, sobre las opciones (igual que `label`; tiene prioridad). */
  groupLabel?: string;
  /** Encierra las opciones en un recuadro (fieldset), con `borderLabel` como leyenda. */
  bordered?: boolean;
  /** Leyenda del recuadro (con `bordered`); sin etiqueta de grupo, es su nombre accesible. */
  borderLabel?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["radioGroup"]>;
}

/**
 * Grupo de opciones excluyentes (radiogroup accesible) con etiqueta, ayuda y error. Úsalo
 * para 2 a 5 opciones visibles; con más, usa Select o Autocomplete.
 */
const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup(
    {
      name,
      options,
      value,
      onChange,
      orientation = "vertical",
      size = "md",
      variant = "default",
      disabled = false,
      required = false,
      error,
      hint,
      label,
      id,
      className = "",
      showSelectedLabel = false,
      selectedLabelText,
      groupLabel,
      bordered = false,
      borderLabel,
      labels,
    },
    ref,
  ) {
    const t = useUiMessages("radioGroup", labels);
    const generatedId = React.useId();
    const baseId = id ?? `${name}-${generatedId}`;
    const titulo = groupLabel ?? label;
    const labelId = `${baseId}-etiqueta`;
    const hintId = `${baseId}-ayuda`;
    const errorId = `${baseId}-error`;
    const describedBy =
      [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;
    const orientationClasses = {
      vertical: styles.groupVertical,
      horizontal: styles.groupHorizontal,
    };

    const selectedOption = options.find((option) => option.value === value);

    const radioGroupContent = (
      <div
        ref={ref}
        id={baseId}
        className={orientationClasses[orientation]}
        role="radiogroup"
        aria-labelledby={titulo ? labelId : undefined}
        aria-label={!titulo ? borderLabel : undefined}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
      >
        {options.map((option) => (
          <RadioButton
            key={option.value}
            name={name}
            label={option.label}
            value={option.value}
            checked={value === option.value}
            onChange={onChange}
            description={option.description}
            disabled={disabled || option.disabled}
            required={required}
            size={size}
            variant={variant}
          />
        ))}
      </div>
    );

    return (
      <div className={className}>
        {titulo && (
          <div
            id={labelId}
            className={`${styles.groupLabel} ${
              required && !value ? styles.groupLabelInvalid : ""
            }`}
          >
            {titulo}
          </div>
        )}
        {bordered ? (
          <fieldset
            className={`${styles.fieldset} ${
              required && !value ? styles.fieldsetInvalid : ""
            }`}
          >
            {borderLabel && (
              <legend
                className={`${styles.legend} ${
                  required && !value ? styles.legendInvalid : ""
                }`}
              >
                {borderLabel}
              </legend>
            )}
            {radioGroupContent}
          </fieldset>
        ) : (
          radioGroupContent
        )}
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
        {showSelectedLabel && (
          <div className={styles.selectedLabel}>
            <strong>{selectedLabelText ?? t.selected}</strong>{" "}
            {selectedOption?.label || value || t.none}
          </div>
        )}
      </div>
    );
  },
);

export default RadioGroup;
