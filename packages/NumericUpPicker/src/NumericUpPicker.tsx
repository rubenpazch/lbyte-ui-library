import React, {
  useState,
  useMemo,
  KeyboardEvent,
  FocusEvent,
  ChangeEvent,
} from "react";
import { MinusIcon, PlusIcon, ErrorIcon, CloseIcon } from "@rubenpazch/icons";
import {
  formatMessage,
  normalizeSize,
  useFieldIds,
  useUiMessages,
  type UiMessages,
} from "@rubenpazch/shared";
import type { SizeProp } from "@rubenpazch/shared";
import styles from "./NumericUpPicker.module.css";

// CSS to hide native number input spinners
const hideSpinnersStyle = `
  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type="number"] {
    -moz-appearance: textfield;
  }
`;

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

/** Tamaño: `sm`, `md`, `lg` (también acepta los nombres antiguos small, medium, large). */
export type NumericUpPickerSize = SizeProp;

export interface NumericUpPickerProps {
  /** id del input; si no se pasa se genera uno. */
  id?: string;
  /** name del input. */
  name?: string;
  /** Textos (por defecto, los del idioma activo): `decrease`, `increase`, `clear`. */
  labels?: Partial<UiMessages["numericUpPicker"]>;
  label?: string;
  /** Valor actual; "" si está vacío. Mientras se escribe puede ser parcial ("-", "1."). */
  value: string | number;
  /**
   * Recibe el valor como texto. Los botones y las flechas entregan el número con 2 decimales
   * ("12.50") o entero con `integerOnly`; al salir del campo se ajusta a `min`/`max`.
   */
  onChange: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  placeholder?: string;
  /** Valor mínimo: los botones no bajan de aquí y al salir del campo se ajusta. */
  min?: number;
  /** Valor máximo: los botones no suben de aquí y al salir del campo se ajusta. */
  max?: number;
  /**
   * Al salir del campo, ajustar a `min`/`max` lo que se escribió (por defecto true); el campo
   * avisa qué se escribió y a cuánto se cambió. Con false el
   * número se queda como se escribió y, si está fuera del rango, el campo se marca con error y
   * dice el límite: úsalo en montos y cantidades, donde cambiar el número en silencio es peor que
   * avisar.
   */
  clampOnBlur?: boolean;
  /** Cuánto suman o restan los botones y las flechas ↑ ↓ (por defecto 0.01). */
  step?: number;
  error?: string;
  hint?: string;
  warning?: string;
  disabled?: boolean;
  className?: string;
  required?: boolean;
  /**
   * Campo obligatorio que queda vacío al salir: con true se rellena con `min` solo si el
   * usuario llegó a enfocarlo; con false (por defecto) se rellena con `min` siempre.
   */
  useMinAsDefault?: boolean;
  /**
   * El valor siempre es negativo: el "-" se pone solo y `min`/`max` se comparan por valor
   * absoluto (p. ej. el cilindro de una receta).
   */
  alwaysNegative?: boolean;
  /** Solo enteros, sin decimales (cantidades, unidades). */
  integerOnly?: boolean;
  /** Muestra siempre el signo: "+1.25" además de "-1.25" (p. ej. graduaciones). */
  showSign?: boolean;
  /**
   * Con el campo vacío, + y − empiezan desde 0. Por defecto, + empieza en `min` y − en `max`.
   */
  defaultToZero?: boolean;
  /** Muestra un botón × para vaciar el campo cuando tiene valor. */
  clearable?: boolean;
  /** Se llama después de vaciar el campo con el botón × (además de `onChange("")`). */
  onClear?: () => void;
  /** Tamaño: sm, md (por defecto) o lg. */
  size?: NumericUpPickerSize;
}

/** Dice qué límite no se cumple, con los que haya. */
const rangeMessage = (
  text: UiMessages["numericUpPicker"],
  min?: number,
  max?: number,
) => {
  if (min !== undefined && max !== undefined)
    return formatMessage(text.outOfRange, { min, max });
  return min !== undefined
    ? formatMessage(text.belowMin, { min })
    : formatMessage(text.aboveMax, { max: max ?? "" });
};

/** Campo numérico con botones − y +, signo opcional, solo enteros, ayuda, advertencia y error. */
const NumericUpPicker = React.forwardRef<
  HTMLInputElement,
  NumericUpPickerProps
>(function NumericUpPicker(
  {
    id,
    name,
    labels,
    label,
    value,
    onChange,
    onBlur,
    onFocus,
    placeholder,
    min,
    max,
    step = 0.01,
    clampOnBlur = true,
    error: errorProp,
    hint,
    warning: warningProp,
    disabled = false,
    className = "",
    required = false,
    useMinAsDefault = false,
    alwaysNegative = false,
    integerOnly = false,
    showSign = false,
    defaultToZero = false,
    clearable = false,
    onClear,
    size: sizeProp = "md",
  },
  ref,
) {
  // Mapa interno con los nombres de clase existentes (small/medium/large).
  const size = ({ sm: "small", md: "medium", lg: "large" } as const)[
    normalizeSize(sizeProp)
  ];
  const text = useUiMessages("numericUpPicker", labels);
  const [hasBeenBlurred, setHasBeenBlurred] = useState(false);
  /** Lo que se escribió y el valor por el que se cambió al salir del campo. */
  const [adjusted, setAdjusted] = useState<{
    typed: string;
    value: string;
  } | null>(null);

  const isEmpty =
    value === "" || value === "-" || value === null || value === undefined;

  const parsedValue =
    typeof value === "string" ? parseFloat(value.replace(/^\+/, "")) : value;
  const isNumericValue = !Number.isNaN(parsedValue);

  const isWithinRange = (() => {
    if (!isNumericValue) return false;
    if (alwaysNegative) {
      const absMin = Math.abs(max ?? -0.25);
      const absMax = Math.abs(min ?? -10.0);
      const absValue = Math.abs(parsedValue);
      return absValue >= absMin && absValue <= absMax;
    }
    if (min !== undefined && parsedValue < min) return false;
    if (max !== undefined && parsedValue > max) return false;
    return true;
  })();

  const outOfRange =
    !clampOnBlur &&
    hasBeenBlurred &&
    !isEmpty &&
    isNumericValue &&
    !isWithinRange;
  const error =
    errorProp ?? (outOfRange ? rangeMessage(text, min, max) : undefined);
  // Solo mientras el campo siga con el valor ajustado (la app puede haber puesto otro).
  const wasAdjusted =
    adjusted !== null && parsedValue === parseFloat(adjusted.value);
  const warning = wasAdjusted
    ? formatMessage(text.adjusted, adjusted)
    : warningProp;
  const field = useFieldIds({
    id,
    name,
    required,
    error,
    warning: !error ? warning : undefined,
    hint: hint && !error && !warning ? hint : undefined,
  });
  // Track if the field has been touched (user has focused on it)
  const [hasBeenTouched, setHasBeenTouched] = useState(false);
  const numValue = typeof value === "string" ? parseFloat(value) || 0 : value;

  // Size-based styling
  const sizeClasses = {
    container: {
      small: styles.stepperSmall,
      medium: styles.stepperMedium,
      large: styles.stepperLarge,
    },
    input: {
      small: styles.inputSmall,
      medium: styles.inputMedium,
      large: styles.inputLarge,
    },
    button: {
      small: styles.buttonSmall,
      medium: styles.buttonMedium,
      large: styles.buttonLarge,
    },
    icon: {
      small: "sm",
      medium: "md",
      large: "lg",
    },
    label: {
      small: styles.labelSmall,
      medium: styles.labelMedium,
      large: styles.labelLarge,
    },
  };

  const containerSize = sizeClasses.container[size];
  const inputSize = sizeClasses.input[size];
  const buttonSize = sizeClasses.button[size];
  const iconSize = sizeClasses.icon[size] as "sm" | "md" | "lg";
  const labelSize = sizeClasses.label[size];

  // Format display value with sign if showSign is true
  const displayValue = useMemo(() => {
    if (
      !showSign ||
      value === "" ||
      value === "-" ||
      value === null ||
      value === undefined
    )
      return value || "";
    const strValue = value.toString();
    const numVal = parseFloat(strValue);
    if (isNaN(numVal)) return value;
    if (numVal > 0 && !strValue.startsWith("+")) {
      return `+${strValue}`;
    }
    return value;
  }, [value, showSign]);

  /** Todo cambio que hace la persona pasa por aquí: el aviso de ajuste ya no aplica. */
  const change = (next: string) => {
    setAdjusted(null);
    onChange(next);
  };

  const handleIncrement = () => {
    // If value is empty or invalid, start from 0 if defaultToZero, otherwise from min (or 0 if no min)
    if (
      value === "" ||
      value === "-" ||
      value === null ||
      value === undefined
    ) {
      const startValue = defaultToZero ? 0 : min !== undefined ? min : 0;
      if (integerOnly) {
        change(Math.round(startValue).toString());
      } else {
        change(startValue.toFixed(2));
      }
      return;
    }

    const newValue = numValue + step;
    if (max === undefined || newValue <= max) {
      if (integerOnly) {
        change(Math.round(newValue).toString());
      } else {
        const formattedValue = newValue.toFixed(2);
        // If alwaysNegative, ensure the value has a negative sign
        change(
          alwaysNegative && newValue > 0
            ? `-${formattedValue}`
            : formattedValue,
        );
      }
    }
  };

  const handleDecrement = () => {
    // If value is empty or invalid, start from 0 if defaultToZero, otherwise from max (or 0 if no max)
    if (
      value === "" ||
      value === "-" ||
      value === null ||
      value === undefined
    ) {
      // Restar en un campo vacío no debe proponer el máximo cuando es un monto (clampOnBlur false).
      const startValue = defaultToZero
        ? 0
        : clampOnBlur
          ? (max ?? 0)
          : (min ?? 0);
      if (integerOnly) {
        change(Math.round(startValue).toString());
      } else {
        change(startValue.toFixed(2));
      }
      return;
    }

    const newValue = numValue - step;
    if (min === undefined || newValue >= min) {
      if (integerOnly) {
        change(Math.round(newValue).toString());
      } else if (alwaysNegative) {
        // For alwaysNegative fields, work with absolute value
        const formattedValue = Math.abs(newValue).toFixed(2);
        change(`-${formattedValue}`);
      } else {
        change(newValue.toFixed(2));
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Handle arrow up/down keys for incrementing/decrementing
    if (e.key === "ArrowUp") {
      e.preventDefault(); // Prevent cursor movement
      handleIncrement();
    } else if (e.key === "ArrowDown") {
      e.preventDefault(); // Prevent cursor movement
      handleDecrement();
    }
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    // Mark field as touched when user focuses on it
    setHasBeenTouched(true);
    // Auto-select all content when focusing
    e.target.select();
    onFocus?.();
  };

  const handleDirectInput = (e: ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;

    // For showSign, remove the plus sign before processing
    if (showSign) {
      inputValue = inputValue.replace(/^\+/, "");
    }

    // For alwaysNegative fields, ensure value always starts with minus sign
    if (alwaysNegative) {
      // Remove any existing minus signs
      inputValue = inputValue.replace(/-/g, "");

      // Allow empty input
      if (inputValue === "") {
        change("-");
        return;
      }

      // Add minus sign at the beginning
      inputValue = `-${inputValue}`;
    }

    // Allow empty input (user deleted content)
    if (inputValue === "" || inputValue === "-") {
      change(inputValue);
      return;
    }

    // Allow typing decimals and negative signs
    change(inputValue);
  };

  const handleClear = () => {
    change("");
    onClear?.();
  };

  /** Pone el límite en lugar de lo escrito y lo dice. */
  const adjust = (next: string) => {
    change(next);
    const sign = showSign && parseFloat(next) > 0 ? "+" : "";
    setAdjusted({ typed: displayValue.toString(), value: `${sign}${next}` });
  };

  const handleBlurWithValidation = () => {
    setHasBeenBlurred(true);
    const inputValue = value.toString();

    // If empty, handle based on required and useMinAsDefault flags
    if (inputValue === "" || inputValue === "-") {
      // For optional fields (!required), allow empty values
      if (!required) {
        change("");
        onBlur?.();
        return;
      }

      // For required fields, only apply useMinAsDefault if the field has been touched
      if (useMinAsDefault && hasBeenTouched && min !== undefined) {
        if (integerOnly) {
          change(Math.round(min).toString());
        } else {
          const formattedValue = Math.abs(min).toFixed(2);
          change(alwaysNegative ? `-${formattedValue}` : min.toFixed(2));
        }
      } else if (!useMinAsDefault && min !== undefined) {
        // For required fields without useMinAsDefault, set to min
        if (integerOnly) {
          change(Math.round(min).toString());
        } else {
          const formattedValue = Math.abs(min).toFixed(2);
          change(alwaysNegative ? `-${formattedValue}` : min.toFixed(2));
        }
      } else if (!hasBeenTouched) {
        // If never touched, keep it empty
        change("");
      } else {
        change(integerOnly ? "0" : alwaysNegative ? "-0.00" : "0.00");
      }
      onBlur?.();
      return;
    }

    // Parse the input value (remove negative sign if present for alwaysNegative fields)
    let numericValue = alwaysNegative
      ? parseFloat(inputValue.replace(/^-/, ""))
      : parseFloat(inputValue);

    // If not a valid number, reset to min or 0
    if (isNaN(numericValue)) {
      if (useMinAsDefault && min !== undefined) {
        if (integerOnly) {
          change(Math.round(min).toString());
        } else {
          const formattedValue = Math.abs(min).toFixed(2);
          change(alwaysNegative ? `-${formattedValue}` : min.toFixed(2));
        }
      } else if (min !== undefined) {
        if (integerOnly) {
          change(Math.round(min).toString());
        } else {
          const formattedValue = Math.abs(min).toFixed(2);
          change(alwaysNegative ? `-${formattedValue}` : min.toFixed(2));
        }
      } else {
        change(integerOnly ? "0" : alwaysNegative ? "-0.00" : "0.00");
      }
      onBlur?.();
      return;
    }

    if (!clampOnBlur) {
      // Lo escrito se respeta: ni se ajusta ni se reescribe con otro formato ("70" sigue siendo "70").
      onBlur?.();
      return;
    }

    // For alwaysNegative fields, work with absolute values for min/max comparison
    if (alwaysNegative) {
      // Clamp the absolute value within the absolute range
      const absMin = Math.abs(max ?? -0.25); // max is the least negative (closest to 0)
      const absMax = Math.abs(min ?? -10.0); // min is the most negative (farthest from 0)

      const outside = numericValue < absMin || numericValue > absMax;
      numericValue = Math.min(Math.max(numericValue, absMin), absMax);

      (outside ? adjust : change)(`-${numericValue.toFixed(2)}`);
      onBlur?.();
      return;
    }

    // Apply useMinAsDefault logic: if value is below min, set to min
    if (useMinAsDefault && min !== undefined && numericValue < min) {
      adjust(integerOnly ? Math.round(min).toString() : min.toFixed(2));
      onBlur?.();
      return;
    }

    // Clamp the value within the range
    let constrainedValue = numericValue;

    if (min !== undefined && constrainedValue < min) {
      constrainedValue = min;
    }

    if (max !== undefined && constrainedValue > max) {
      constrainedValue = max;
    }

    // Format and send the constrained value
    const emit = constrainedValue === numericValue ? change : adjust;
    if (integerOnly) {
      emit(Math.round(constrainedValue).toString());
    } else {
      emit(constrainedValue.toFixed(2));
    }
    onBlur?.();
  };

  // Disable buttons only if value is not empty and at min/max
  // When value is empty, allow both buttons (they will set to min/max)

  const showSuccess =
    hasBeenBlurred &&
    !disabled &&
    !error &&
    !warning &&
    !isEmpty &&
    isNumericValue &&
    isWithinRange;

  // For alwaysNegative fields, we compare absolute values
  const isAtMin =
    !isEmpty &&
    (alwaysNegative
      ? min !== undefined && Math.abs(numValue) >= Math.abs(min)
      : min !== undefined && numValue <= min);

  const isAtMax =
    !isEmpty &&
    (alwaysNegative
      ? max !== undefined && Math.abs(numValue) <= Math.abs(max)
      : max !== undefined && numValue >= max);

  return (
    <div className={className} data-testid="numeric-up-picker">
      <style>{hideSpinnersStyle}</style>
      {/* Top Label */}
      {label && (
        <label
          htmlFor={field.inputId}
          className={classNames(
            styles.label,
            labelSize,
            error ? styles.labelError : styles.labelNormal,
          )}
        >
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {/* Stepper Container - Compact */}
      <div
        className={classNames(
          styles.stepper,
          containerSize,
          error && styles.stepperError,
          disabled && styles.stepperDisabled,
          !error &&
            !disabled &&
            (showSuccess ? styles.stepperSuccess : styles.stepperNormal),
        )}
        data-testid="stepper-container"
        data-error={!!error}
        data-disabled={disabled}
      >
        {/* Minus Button */}
        <button
          type="button"
          onClick={handleDecrement}
          disabled={disabled || isAtMin}
          className={classNames(
            styles.button,
            styles.buttonLeft,
            buttonSize,
            error ? styles.buttonError : styles.buttonNormal,
          )}
          title={text.decrease}
          aria-label={text.decrease}
          data-testid="decrement-button"
        >
          <MinusIcon size={iconSize} />
        </button>

        {/* Center Display Area */}
        <div className={styles.inputWrapper}>
          {/* Value Display Only */}
          <input
            ref={ref}
            {...field.controlProps}
            name={name}
            required={required}
            inputMode={integerOnly ? "numeric" : "decimal"}
            type="text"
            step={step}
            min={min}
            max={max}
            value={displayValue}
            onChange={handleDirectInput}
            onBlur={handleBlurWithValidation}
            onFocus={handleFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className={classNames(
              styles.input,
              inputSize,
              error
                ? styles.inputError
                : showSuccess
                  ? styles.inputSuccess
                  : styles.inputNormal,
              clearable && !isEmpty && styles.inputWithClear,
            )}
            style={{
              WebkitAppearance: "none",
              MozAppearance: "textfield",
              appearance: "none",
            }}
            data-testid="numeric-up-input"
          />

          {/* Clear Button - appears when clearable and has value */}
          {clearable && !isEmpty && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className={styles.clearButton}
              title={text.clear}
              aria-label={text.clear}
              data-testid="clear-button"
            >
              <CloseIcon size="sm" className={styles.clearIcon} />
            </button>
          )}
        </div>

        {/* Plus Button */}
        <button
          type="button"
          onClick={handleIncrement}
          disabled={disabled || isAtMax}
          className={classNames(
            styles.button,
            styles.buttonRight,
            buttonSize,
            error ? styles.buttonError : styles.buttonNormal,
          )}
          title={text.increase}
          aria-label={text.increase}
          data-testid="increment-button"
        >
          <PlusIcon size={iconSize} />
        </button>
      </div>

      {/* Bottom Messages: Error has priority */}
      {error && (
        <div
          id={field.errorId}
          role="alert"
          className={classNames(styles.message, styles.errorMessage)}
        >
          <ErrorIcon size="sm" className={styles.messageIcon} />
          <p className={styles.messageText}>{error}</p>
        </div>
      )}

      {/* Warning message (shows if no error) */}
      {warning && !error && (
        <div
          id={field.warningId}
          role={wasAdjusted ? "status" : undefined}
          className={classNames(styles.message, styles.warningMessage)}
        >
          <div className={styles.messageIcon} aria-hidden="true">
            <span>!</span>
          </div>
          <p className={styles.messageText}>{warning}</p>
        </div>
      )}

      {/* Hint message (shows if no error or warning) */}
      {hint && !error && !warning && (
        <div
          id={field.hintId}
          className={classNames(styles.message, styles.hintMessage)}
        >
          <p className={styles.messageText}>{hint}</p>
        </div>
      )}
    </div>
  );
});

NumericUpPicker.displayName = "NumericUpPicker";

export default NumericUpPicker;
