import React, { useState, useMemo, useEffect, useId } from "react";
import {
  CheckIcon,
  ErrorIcon,
  EyeIcon,
  EyeOffIcon,
  InfoIcon,
} from "@rubenpazch/icons";
import {
  normalizeSize,
  useFieldIds,
  useUiMessages,
  type SizeProp,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./TextInput.module.css";

/** Atributos nativos del <input> que se pasan tal cual (autoFocus, inputMode, spellCheck, aria-*, data-*…). */
export type TextInputNativeProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  | "value"
  | "onChange"
  | "onBlur"
  | "onFocus"
  | "type"
  | "size"
  | "className"
  | "id"
  | "name"
  | "required"
  | "disabled"
  | "placeholder"
  | "maxLength"
  | "minLength"
  | "pattern"
  | "autoComplete"
  | "min"
  | "max"
  | "step"
>;

export interface TextInputProps extends TextInputNativeProps {
  /** id del input; si no se pasa se genera uno (la etiqueta se asocia sola). */
  id?: string;
  /** name del input (formularios nativos, react-hook-form…). */
  name?: string;
  label?: string;
  /** Texto del campo (controlado). */
  value: string;
  /** Recibe el texto nuevo, no el evento. */
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  warning?: string;
  required?: boolean;
  disabled?: boolean;
  /**
   * Tipo del input: text (por defecto), email, tel, password, number, url o search. Con
   * "password" aparece el botón para ver lo escrito (`showPasswordToggle`).
   */
  type?: "text" | "email" | "tel" | "password" | "number" | "url" | "search";
  className?: string;
  hint?: string;
  /** Largo máximo: el input no deja escribir más. */
  maxLength?: number;
  /** Largo mínimo: con `minLengthMessage`, avisa si lo escrito es más corto. */
  minLength?: number;
  /** Inline error shown when the value is non-empty but shorter than `minLength`. */
  minLengthMessage?: string;
  /** Expresión regular que debe cumplir el valor (atributo `pattern` del HTML); cuenta para `onValidityChange`. */
  pattern?: string;
  /** Icono dentro del campo, a la izquierda. */
  icon?: React.ReactNode;
  onBlur?: () => void;
  onFocus?: () => void;
  /**
   * Fires whenever the field's overall validity changes (respecting `required`,
   * `validateEmail`, `minLength`, `maxLength`, `pattern` and `error`). Lets the
   * parent gate a submit button on the component's own validation, without
   * duplicating the rules.
   */
  onValidityChange?: (isValid: boolean) => void;
  /** Atributo `autoComplete` del HTML ("email", "current-password", "off"…). */
  autoComplete?: string;
  /** Con `type="number"`: valor mínimo (atributo del HTML). Para números, NumericUpPicker suele ser mejor. */
  min?: number;
  /** Con `type="number"`: valor máximo (atributo del HTML). */
  max?: number;
  /** Con `type="number"`: incremento (atributo del HTML). */
  step?: number;
  /**
   * Valida el formato de correo mientras se escribe y sugiere correcciones de dominios mal
   * escritos ("gmial.com" → "gmail.com"). Los mensajes solo se ven si pasas `emailValidMessage`,
   * `emailInvalidMessage` y `emailSuggestionMessage`.
   */
  validateEmail?: boolean;
  /**
   * Con `type="password"`: medidor de fortaleza bajo el campo. Sus textos vienen de
   * `strengthLabels`, `strengthLabelPrefix` y `requirementsLabels`. Se ignora si hay `passwordRules`.
   */
  showPasswordStrength?: boolean;
  /** Mensaje bajo un campo `required` que está vacío. Sin él no se muestra nada. */
  requiredMessage?: string;
  /** Con `validateEmail`: mensaje cuando el correo es válido. */
  emailValidMessage?: string;
  /** Con `validateEmail`: mensaje cuando el correo no tiene formato válido. */
  emailInvalidMessage?: string;
  /** Con `validateEmail`: mensaje de sugerencia; `{suggestion}` se reemplaza por el correo corregido. */
  emailSuggestionMessage?: string;
  /** Con `showPasswordStrength`: texto de cada nivel (none, weak, fair, good, strong, very-strong). */
  strengthLabels?: Partial<Record<PasswordStrengthKey, string>>;
  /** Con `showPasswordStrength`: texto antes del nivel ("Seguridad:"). */
  strengthLabelPrefix?: string;
  /**
   * Con `showPasswordStrength`: lista de requisitos (lowercase, uppercase, number, special,
   * minLength); se muestra solo cada requisito con texto.
   */
  requirementsLabels?: Partial<PasswordRequirementsLabels>;
  /**
   * Con `type="password"`, las reglas de tu backend para una contraseña nueva. Se muestran
   * como lista bajo el campo desde el inicio, cada una se marca al cumplirse y todas cuentan
   * para `onValidityChange`. Si las pasas, reemplazan al medidor por composición
   * (`showPasswordStrength` y `requirementsLabels` se ignoran).
   */
  passwordRules?: PasswordRule[];
  /** Textos de la lista de reglas: título y estado de cada regla para lectores de pantalla. */
  passwordRulesLabels?: Partial<PasswordRulesLabels>;
  /**
   * Con `type="password"`, botón para ver u ocultar lo escrito. Por defecto true.
   */
  showPasswordToggle?: boolean;
  /**
   * Textos del botón de contraseña (accesibilidad).
   * @deprecated Usa `labels.showPassword` y `labels.hidePassword` (se pueden pasar por separado).
   */
  passwordToggleLabels?: Partial<{ show: string; hide: string }>;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`):
   * `showPassword`, `hidePassword`, `passwordRulesTitle`, `ruleMet`, `ruleUnmet`.
   */
  labels?: Partial<UiMessages["textInput"]>;
  /**
   * Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace
   * ("¿Olvidaste tu contraseña?")… No va dentro del `<label>`.
   */
  labelAction?: React.ReactNode;
  /**
   * Bloque pegado a la izquierda del campo: un texto ("S/", "https://"), un icono o un botón.
   * Si es texto, los lectores de pantalla lo leen como parte de la descripción del campo.
   */
  startAddon?: React.ReactNode;
  /** Bloque pegado a la derecha del campo: un texto (".pe", "kg") o un botón ("Buscar"). */
  endAddon?: React.ReactNode;
  /**
   * Tamaño: sm (filas compactas: varios campos en una línea, tablas, paneles), md (por defecto)
   * o lg; también small, medium, large. Con la misma altura que Select del mismo tamaño.
   */
  size?: TextInputSize;
}

export type TextInputSize = SizeProp;

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

// Email validation regex (más completa)
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// Function to suggest email corrections
const suggestEmailCorrection = (email: string): string | null => {
  if (!email || !email.includes("@")) return null;

  const [localPart, domainPart] = email.split("@");
  if (!domainPart) return null;

  // Check for common typos in domains
  const typos: Record<string, string> = {
    "gmial.com": "gmail.com",
    "gmai.com": "gmail.com",
    "gmil.com": "gmail.com",
    "hotmial.com": "hotmail.com",
    "hotmal.com": "hotmail.com",
    "outlok.com": "outlook.com",
    "yahooo.com": "yahoo.com",
    "yaho.com": "yahoo.com",
  };

  if (typos[domainPart.toLowerCase()]) {
    return `${localPart}@${typos[domainPart.toLowerCase()]}`;
  }

  return null;
};

type PasswordStrengthKey =
  "none" | "weak" | "fair" | "good" | "strong" | "very-strong";

type PasswordRequirementsLabels = {
  lowercase: string;
  uppercase: string;
  number: string;
  special: string;
  minLength: string;
};

/** Una regla de contraseña: el texto que se ve y la prueba que dice si se cumple. */
export interface PasswordRule {
  /** Identificador estable (no se muestra). */
  id: string;
  /** Texto de la regla, p. ej. "12 caracteres o más". */
  label: string;
  /** true si el valor cumple la regla. */
  test: (value: string) => boolean;
}

/** Textos de la lista de reglas de contraseña. */
export interface PasswordRulesLabels {
  /** Título de la lista. */
  title: string;
  /** Estado de una regla cumplida (solo lectores de pantalla). */
  met: string;
  /** Estado de una regla pendiente (solo lectores de pantalla). */
  unmet: string;
}

// Password strength checker
const checkPasswordStrength = (password: string) => {
  if (!password) return { score: 0, strength: "none" as PasswordStrengthKey };

  let score = 0;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
  const isLongEnough = password.length >= 8;

  if (hasLowerCase) score++;
  if (hasUpperCase) score++;
  if (hasNumbers) score++;
  if (hasSpecialChar) score++;
  if (isLongEnough) score++;

  if (score <= 1) return { score, strength: "weak" as PasswordStrengthKey };
  if (score <= 2) return { score, strength: "fair" as PasswordStrengthKey };
  if (score <= 3) return { score, strength: "good" as PasswordStrengthKey };
  if (score === 4) return { score, strength: "strong" as PasswordStrengthKey };
  return { score, strength: "very-strong" as PasswordStrengthKey };
};

/**
 * Campo de texto de una línea con etiqueta, ayuda, advertencia y error. Incluye validación
 * de correo con sugerencias, contraseña (ver/ocultar, reglas o medidor de fortaleza), icono y
 * bloques a los lados (`startAddon`, `endAddon`).
 */
const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(
    {
      id,
      name,
      label,
      value,
      onChange,
      placeholder,
      error,
      warning,
      required = false,
      disabled = false,
      type = "text",
      className = "",
      hint,
      maxLength,
      minLength,
      minLengthMessage,
      pattern,
      icon,
      onBlur,
      onFocus,
      onValidityChange,
      autoComplete,
      validateEmail = false,
      showPasswordStrength = false,
      requiredMessage,
      emailValidMessage,
      emailInvalidMessage,
      emailSuggestionMessage,
      strengthLabels,
      strengthLabelPrefix,
      requirementsLabels,
      passwordRules,
      passwordRulesLabels,
      showPasswordToggle = true,
      passwordToggleLabels,
      labels,
      labelAction,
      startAddon,
      endAddon,
      size,
      ...nativeProps
    },
    ref,
  ) {
    const [isFocused, setIsFocused] = useState(false);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const hasPasswordToggle =
      type === "password" && showPasswordToggle && !validateEmail;

    // Email suggestion (check typos first, before validation)
    const emailSuggestion = useMemo(() => {
      if (!validateEmail || !value) return null;
      return suggestEmailCorrection(value);
    }, [validateEmail, value]);

    // Validate email (email is valid if it matches regex AND has no typo suggestion)
    const isValidEmail = useMemo(() => {
      if (!validateEmail || !value) return null;
      const matchesFormat = EMAIL_REGEX.test(value);
      const hasSuggestion = emailSuggestion !== null;
      return matchesFormat && !hasSuggestion;
    }, [validateEmail, value, emailSuggestion]);

    const isEmailInvalid =
      validateEmail && value && !isValidEmail && !emailSuggestion;
    const emailError = isEmailInvalid ? emailInvalidMessage || null : null;

    // Inline min-length error (shown once the user has typed something), so a
    // password field can surface "too short" the same way email surfaces format.
    const isMinLengthInvalid = Boolean(
      minLength && value.length > 0 && value.length < minLength,
    );

    const meetsMinLength = minLength ? value.length >= minLength : true;
    const meetsMaxLength = maxLength ? value.length <= maxLength : true;
    const matchesPattern = pattern ? new RegExp(pattern).test(value) : true;

    // Reglas propias de la contraseña (las del backend): reemplazan al medidor por composición.
    const ruleResults = useMemo(() => {
      if (type !== "password" || !passwordRules?.length) return null;
      return passwordRules.map((rule) => ({ ...rule, met: rule.test(value) }));
    }, [type, passwordRules, value]);
    const meetsRules = ruleResults ? ruleResults.every((r) => r.met) : true;
    const t = useUiMessages("textInput", labels, {
      showPassword: passwordToggleLabels?.show,
      hidePassword: passwordToggleLabels?.hide,
      passwordRulesTitle: passwordRulesLabels?.title,
      ruleMet: passwordRulesLabels?.met,
      ruleUnmet: passwordRulesLabels?.unmet,
    });
    const rulesLabels: PasswordRulesLabels = {
      title: t.passwordRulesTitle,
      met: t.ruleMet,
      unmet: t.ruleUnmet,
    };

    const showSuccess = Boolean(
      value &&
      !error &&
      !isEmailInvalid &&
      !emailSuggestion &&
      (!required || value.length > 0) &&
      (!validateEmail || isValidEmail) &&
      meetsMinLength &&
      meetsMaxLength &&
      matchesPattern &&
      meetsRules,
    );

    // Password strength
    const passwordStrength = useMemo(() => {
      if (type !== "password" || !showPasswordStrength || ruleResults)
        return null;
      return checkPasswordStrength(value);
    }, [type, value, showPasswordStrength, ruleResults]);

    // Overall field validity, exposed to the parent so it can gate a submit
    // button on the component's own rules (no need to re-implement them).
    const isFieldValid = Boolean(
      !disabled &&
      !error &&
      (!required || value.trim().length > 0) &&
      (!validateEmail || isValidEmail) &&
      meetsMinLength &&
      meetsMaxLength &&
      matchesPattern &&
      meetsRules,
    );

    useEffect(() => {
      onValidityChange?.(isFieldValid);
    }, [isFieldValid, onValidityChange]);

    const handleFocus = () => {
      setIsFocused(true);
      onFocus?.();
    };

    const handleBlur = () => {
      setIsFocused(false);
      onBlur?.();
    };

    // Character count for inputs with maxLength
    const showCharCount = maxLength && type === "text" && value;
    const charCount = value.length;
    const charPercentage = maxLength ? (charCount / maxLength) * 100 : 0;
    const isNearLimit = charPercentage > 80;
    const isAtLimit = charPercentage >= 100;

    const visibleError =
      error ||
      (isEmailInvalid && emailInvalidMessage) ||
      (isMinLengthInvalid && minLengthMessage) ||
      undefined;
    const showHint = Boolean(hint && !error && !isEmailInvalid);
    const field = useFieldIds({
      id,
      name,
      required,
      error: visibleError || undefined,
      warning: !visibleError ? warning : undefined,
      hint: showHint ? hint : undefined,
    });

    const addonId = useId();
    const hasAddon = Boolean(startAddon || endAddon);
    const textAddonIds = [
      typeof startAddon === "string" || typeof startAddon === "number"
        ? `${addonId}-start`
        : null,
      typeof endAddon === "string" || typeof endAddon === "number"
        ? `${addonId}-end`
        : null,
    ].filter(Boolean);
    const rulesId = `${addonId}-rules`;
    const describedBy =
      [
        field.controlProps["aria-describedby"],
        ...textAddonIds,
        ruleResults ? rulesId : null,
      ]
        .filter(Boolean)
        .join(" ") || undefined;
    const hasErrorState = Boolean(
      error || isEmailInvalid || isMinLengthInvalid,
    );

    const normalizedSize = normalizeSize(size);
    const sizeClass = { sm: styles.sizeSm, md: undefined, lg: styles.sizeLg }[
      normalizedSize
    ];

    return (
      <div
        className={classNames(styles.container, sizeClass, className)}
        data-testid="text-input"
        data-size={normalizedSize}
      >
        {/* Label */}
        {label &&
          (() => {
            const labelEl = (
              <label htmlFor={field.inputId} className={styles.label}>
                {label}
                {required && (
                  <span className={styles.required} aria-hidden="true">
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

        {/* Input Field (con bloques pegados opcionales) */}
        <div
          className={
            hasAddon
              ? classNames(
                  styles.group,
                  hasErrorState ? styles.groupError : undefined,
                  disabled ? styles.groupDisabled : undefined,
                )
              : styles.groupless
          }
        >
          {startAddon && (
            <div
              id={`${addonId}-start`}
              className={classNames(styles.addon, styles.addonStart)}
              data-testid="start-addon"
            >
              {startAddon}
            </div>
          )}
          <div className={styles.inputContainer}>
            {/* Icon before input */}
            {icon && !isFocused && <div className={styles.icon}>{icon}</div>}

            <input
              data-testid="input-field"
              {...nativeProps}
              ref={ref}
              {...field.controlProps}
              aria-describedby={describedBy}
              name={name}
              required={required}
              type={
                validateEmail
                  ? "text"
                  : hasPasswordToggle && passwordVisible
                    ? "text"
                    : type
              }
              inputMode={validateEmail ? "email" : nativeProps.inputMode}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder={placeholder}
              disabled={disabled}
              maxLength={maxLength}
              minLength={minLength}
              pattern={pattern}
              autoComplete={autoComplete}
              className={classNames(
                styles.input,
                icon ? styles.inputWithIcon : undefined,
                startAddon ? styles.inputAfterAddon : undefined,
                endAddon ? styles.inputBeforeAddon : undefined,
                showCharCount ? styles.inputWithCharCount : undefined,
                hasPasswordToggle ? styles.inputWithToggle : undefined,
                error || isEmailInvalid || isMinLengthInvalid
                  ? styles.inputError
                  : undefined,
                !disabled && !error && !emailError && showSuccess
                  ? styles.inputSuccess
                  : undefined,
              )}
              data-error={!!error || !!isEmailInvalid || isMinLengthInvalid}
            />

            {hasPasswordToggle && (
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setPasswordVisible((v) => !v)}
                aria-label={passwordVisible ? t.hidePassword : t.showPassword}
                aria-pressed={passwordVisible}
                aria-controls={field.inputId}
                disabled={disabled}
              >
                {passwordVisible ? (
                  <EyeOffIcon size="sm" />
                ) : (
                  <EyeIcon size="sm" />
                )}
              </button>
            )}

            {/* Character count */}
            {showCharCount && (
              <div
                className={classNames(
                  styles.charCount,
                  isAtLimit
                    ? styles.charCountLimit
                    : isNearLimit
                      ? styles.charCountNear
                      : styles.charCountNormal,
                )}
                data-testid="char-count"
              >
                <div>
                  {charCount}/{maxLength}
                </div>
                {isAtLimit && (
                  <ErrorIcon className={styles.charCountIcon} size="sm" />
                )}
              </div>
            )}
          </div>
          {endAddon && (
            <div
              id={`${addonId}-end`}
              className={classNames(styles.addon, styles.addonEnd)}
              data-testid="end-addon"
            >
              {endAddon}
            </div>
          )}
        </div>

        {/* Character count bar (for long text) */}
        {showCharCount && maxLength > 20 && (
          <div className={styles.charProgressBar}>
            <div
              className={classNames(
                styles.charProgress,
                isAtLimit
                  ? styles.charProgressLimit
                  : isNearLimit
                    ? styles.charProgressNear
                    : styles.charProgressNormal,
              )}
              style={{ width: `${Math.min(charPercentage, 100)}%` }}
            />
          </div>
        )}

        {/* Hint Text */}
        {showHint && (
          <p id={field.hintId} className={styles.hint}>
            {hint}
          </p>
        )}

        {/* Warning (no bloquea) */}
        {warning && !visibleError && (
          <p id={field.warningId} className={styles.warning}>
            {warning}
          </p>
        )}

        {/* Required helper */}
        {required && !value && !error && !isEmailInvalid && requiredMessage && (
          <p className={styles.requiredHelper}>{requiredMessage}</p>
        )}

        {/* Email validation info */}
        {validateEmail && value && isValidEmail && emailValidMessage && (
          <div
            className={classNames(styles.validationMessage, styles.validEmail)}
          >
            <CheckIcon className={styles.validationIcon} size="sm" />
            <p className={styles.validationText}>{emailValidMessage}</p>
          </div>
        )}

        {/* Email suggestion for typos */}
        {emailSuggestion && !error && emailSuggestionMessage && (
          <div
            className={classNames(
              styles.validationMessage,
              styles.emailSuggestion,
            )}
          >
            <InfoIcon className={styles.validationIcon} size="sm" />
            <p className={styles.validationText}>
              {emailSuggestionMessage.replace("{suggestion}", emailSuggestion)}
              <button
                type="button"
                onClick={() => onChange(emailSuggestion)}
                className={styles.suggestionButton}
              >
                {emailSuggestion}
              </button>
            </p>
          </div>
        )}

        {/* Reglas propias de la contraseña */}
        {ruleResults && (
          <div
            id={rulesId}
            className={styles.requirements}
            data-testid="password-rules"
          >
            <p className={styles.rulesTitle}>{rulesLabels.title}</p>
            <ul className={styles.rulesList}>
              {ruleResults.map((rule) => (
                <li
                  key={rule.id}
                  className={styles.requirement}
                  data-met={rule.met}
                >
                  <CheckIcon
                    aria-hidden="true"
                    className={classNames(
                      styles.requirementIcon,
                      rule.met
                        ? styles.requirementIconMet
                        : styles.requirementIconUnmet,
                    )}
                    size="sm"
                  />
                  <span
                    className={classNames(
                      styles.requirementText,
                      rule.met && styles.requirementTextMet,
                    )}
                  >
                    {rule.label}
                  </span>
                  <span className={styles.srOnly}>
                    {` (${rule.met ? rulesLabels.met : rulesLabels.unmet})`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Password strength indicator */}
        {passwordStrength && passwordStrength.score > 0 && (
          <div className={styles.passwordStrength}>
            {/* Strength bar */}
            <div className={styles.strengthBar}>
              {[0, 1, 2, 3, 4].map((index) => (
                <div
                  key={index}
                  className={classNames(
                    styles.strengthSegment,
                    index < passwordStrength.score
                      ? passwordStrength.strength === "weak"
                        ? styles.strengthSegmentWeak
                        : passwordStrength.strength === "fair"
                          ? styles.strengthSegmentFair
                          : passwordStrength.strength === "good"
                            ? styles.strengthSegmentGood
                            : passwordStrength.strength === "strong"
                              ? styles.strengthSegmentStrong
                              : styles.strengthSegmentVeryStrong
                      : styles.strengthSegmentInactive,
                  )}
                />
              ))}
            </div>

            {/* Strength label */}
            {(strengthLabelPrefix ||
              strengthLabels?.[passwordStrength.strength]) && (
              <div className={styles.strengthLabel}>
                <p className={styles.strengthText}>
                  {strengthLabelPrefix && `${strengthLabelPrefix} `}
                  <span
                    className={classNames(
                      styles.strengthValue,
                      passwordStrength.strength === "weak"
                        ? styles.strengthValueWeak
                        : passwordStrength.strength === "fair"
                          ? styles.strengthValueFair
                          : passwordStrength.strength === "good"
                            ? styles.strengthValueGood
                            : passwordStrength.strength === "strong"
                              ? styles.strengthValueStrong
                              : styles.strengthValueVeryStrong,
                    )}
                  >
                    {strengthLabels?.[passwordStrength.strength]}
                  </span>
                </p>
              </div>
            )}

            {/* Requirements checklist */}
            {requirementsLabels && (
              <div className={styles.requirements}>
                {requirementsLabels.lowercase && (
                  <div className={styles.requirement}>
                    <CheckIcon
                      className={classNames(
                        styles.requirementIcon,
                        /[a-z]/.test(value)
                          ? styles.requirementIconMet
                          : styles.requirementIconUnmet,
                      )}
                      size="sm"
                    />
                    <span
                      className={classNames(
                        styles.requirementText,
                        /[a-z]/.test(value) && styles.requirementTextMet,
                      )}
                    >
                      {requirementsLabels.lowercase}
                    </span>
                  </div>
                )}
                {requirementsLabels.uppercase && (
                  <div className={styles.requirement}>
                    <CheckIcon
                      className={classNames(
                        styles.requirementIcon,
                        /[A-Z]/.test(value)
                          ? styles.requirementIconMet
                          : styles.requirementIconUnmet,
                      )}
                      size="sm"
                    />
                    <span
                      className={classNames(
                        styles.requirementText,
                        /[A-Z]/.test(value) && styles.requirementTextMet,
                      )}
                    >
                      {requirementsLabels.uppercase}
                    </span>
                  </div>
                )}
                {requirementsLabels.number && (
                  <div className={styles.requirement}>
                    <CheckIcon
                      className={classNames(
                        styles.requirementIcon,
                        /\d/.test(value)
                          ? styles.requirementIconMet
                          : styles.requirementIconUnmet,
                      )}
                      size="sm"
                    />
                    <span
                      className={classNames(
                        styles.requirementText,
                        /\d/.test(value) && styles.requirementTextMet,
                      )}
                    >
                      {requirementsLabels.number}
                    </span>
                  </div>
                )}
                {requirementsLabels.special && (
                  <div className={styles.requirement}>
                    <CheckIcon
                      className={classNames(
                        styles.requirementIcon,
                        /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value)
                          ? styles.requirementIconMet
                          : styles.requirementIconUnmet,
                      )}
                      size="sm"
                    />
                    <span
                      className={classNames(
                        styles.requirementText,
                        /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value) &&
                          styles.requirementTextMet,
                      )}
                    >
                      {requirementsLabels.special}
                    </span>
                  </div>
                )}
                {requirementsLabels.minLength && (
                  <div className={styles.requirement}>
                    <CheckIcon
                      className={classNames(
                        styles.requirementIcon,
                        value.length >= 8
                          ? styles.requirementIconMet
                          : styles.requirementIconUnmet,
                      )}
                      size="sm"
                    />
                    <span
                      className={classNames(
                        styles.requirementText,
                        value.length >= 8 && styles.requirementTextMet,
                      )}
                    >
                      {requirementsLabels.minLength}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Error Message */}
        {visibleError && (
          <div id={field.errorId} className={styles.error} role="alert">
            <ErrorIcon className={styles.errorIcon} size="sm" />
            <p className={styles.errorText}>{visibleError}</p>
          </div>
        )}
      </div>
    );
  },
);

TextInput.displayName = "TextInput";

export default TextInput;
