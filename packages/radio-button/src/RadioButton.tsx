import React from "react";
import styles from "./RadioButton.module.css";

export type RadioSize = "sm" | "md" | "lg";
export type RadioVariant =
  "default" | "primary" | "success" | "warning" | "danger";

/** Atributos nativos del <input> que se pasan tal cual (aria-*, data-*, autoFocus, form…). */
export type RadioButtonNativeProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  | "id"
  | "name"
  | "value"
  | "checked"
  | "defaultChecked"
  | "onChange"
  | "disabled"
  | "className"
  | "required"
  | "size"
  | "type"
>;

export interface RadioButtonProps extends RadioButtonNativeProps {
  id?: string;
  name: string;
  label: string;
  /** Valor de esta opción; es lo que recibe `onChange` al elegirla. */
  value: string;
  /** Elegida o no (controlado). */
  checked?: boolean;
  /** Recibe el `value` de esta opción al elegirla, no el evento. */
  onChange?: (value: string) => void;
  disabled?: boolean;
  /** Texto de ayuda bajo la etiqueta; se asocia con aria-describedby. */
  description?: string;
  error?: string;
  className?: string;
  required?: boolean;
  /** Tamaño del círculo y del texto: sm, md (por defecto) o lg. */
  size?: RadioSize;
  /** Color de la opción elegida: default, primary, success, warning o danger. */
  variant?: RadioVariant;
}

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

const sizeClasses: Record<
  RadioSize,
  { radio: string; label: string; description: string; container: string }
> = {
  sm: {
    radio: styles.radioSm,
    label: styles.labelSm,
    description: styles.descriptionSm,
    container: styles.containerSm,
  },
  md: {
    radio: styles.radioMd,
    label: styles.labelMd,
    description: styles.descriptionMd,
    container: styles.containerMd,
  },
  lg: {
    radio: styles.radioLg,
    label: styles.labelLg,
    description: styles.descriptionLg,
    container: styles.containerLg,
  },
};

const variantClasses: Record<RadioVariant, { checked: string; focus: string }> =
  {
    default: {
      checked: styles.radioDefault,
      focus: styles.radioFocusDefault,
    },
    primary: {
      checked: styles.radioPrimary,
      focus: styles.radioFocusPrimary,
    },
    success: {
      checked: styles.radioSuccess,
      focus: styles.radioFocusSuccess,
    },
    warning: {
      checked: styles.radioWarning,
      focus: styles.radioFocusWarning,
    },
    danger: {
      checked: styles.radioDanger,
      focus: styles.radioFocusDanger,
    },
  };

/**
 * Una opción de radio con etiqueta y descripción. Para un grupo de opciones usa RadioGroup,
 * que arma las opciones, la etiqueta, el error y el rol radiogroup.
 */
const RadioButton = React.forwardRef<HTMLInputElement, RadioButtonProps>(
  function RadioButton(
    {
      id,
      name,
      label,
      value,
      checked = false,
      onChange,
      disabled = false,
      description,
      error,
      className = "",
      required = false,
      size = "md",
      variant = "default",
      ...nativeProps
    },
    ref,
  ) {
    const radioId = id || `radio-${name}-${value}`;
    const describedBy =
      [description && `${radioId}-description`, error && `${radioId}-error`]
        .filter(Boolean)
        .join(" ") || undefined;
    const sizes = sizeClasses[size];
    const variants = variantClasses[variant];

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange && !disabled) {
        onChange(event.target.value);
      }
    };

    const radioClasses = classNames(
      styles.radio,
      sizes.radio,
      sizes.container,
      variants.checked,
      variants.focus,
      required && !checked
        ? styles.radioBorderRequired
        : styles.radioBorderDefault,
      disabled && styles.radioDisabled,
    );

    const labelClasses = classNames(
      styles.label,
      sizes.label,
      disabled
        ? styles.labelDisabled
        : required && !checked
          ? styles.labelRequired
          : styles.labelDefault,
    );

    const descriptionClasses = classNames(
      styles.description,
      sizes.description,
    );

    const errorClasses = classNames(
      styles.error,
      size === "sm"
        ? styles.errorSm
        : size === "lg"
          ? styles.errorLg
          : styles.errorMd,
    );

    return (
      <div
        className={classNames(styles.container, className)}
        data-testid="radio-button-container"
        data-size={size}
        data-variant={variant}
        data-checked={checked}
        data-disabled={disabled}
        data-error={!!error}
      >
        <div className={classNames(styles.radioWrapper, sizes.container)}>
          <input
            {...nativeProps}
            ref={ref}
            id={radioId}
            name={name}
            type="radio"
            value={value}
            checked={checked}
            onChange={handleChange}
            disabled={disabled}
            required={required}
            className={radioClasses}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
          />
        </div>
        <div className={styles.contentWrapper}>
          <label htmlFor={radioId} className={labelClasses}>
            {label}
          </label>
          {description && (
            <p id={`${radioId}-description`} className={descriptionClasses}>
              {description}
            </p>
          )}
          {error && (
            <p id={`${radioId}-error`} className={errorClasses}>
              {error}
            </p>
          )}
        </div>
      </div>
    );
  },
);

export default RadioButton;
