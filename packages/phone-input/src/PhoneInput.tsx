import React from "react";
import Select from "@rubenpazch/select";
import TextInput from "@rubenpazch/text-input";
import { CheckIcon } from "@rubenpazch/icons";
import styles from "./PhoneInput.module.css";

export interface PhoneCountry {
  /** Código ISO 3166-1 alfa-2: `PE`, `MX`… */
  code: string;
  /** Nombre que se muestra en el selector. */
  name: string;
  /** Prefijo internacional: `+51`. */
  dialCode: string;
  /** Dígitos del número nacional (sin prefijo). */
  digits: number;
  /** Máscara de presentación: cada `#` es un dígito. */
  mask: string;
}

/** Países disponibles por defecto. Perú primero. */
export const PHONE_COUNTRIES: PhoneCountry[] = [
  { code: "PE", name: "Perú", dialCode: "+51", digits: 9, mask: "### ### ###" },
  {
    code: "MX",
    name: "México",
    dialCode: "+52",
    digits: 10,
    mask: "### ### ####",
  },
  {
    code: "CO",
    name: "Colombia",
    dialCode: "+57",
    digits: 10,
    mask: "### ### ####",
  },
  {
    code: "CL",
    name: "Chile",
    dialCode: "+56",
    digits: 9,
    mask: "# #### ####",
  },
  {
    code: "AR",
    name: "Argentina",
    dialCode: "+54",
    digits: 10,
    mask: "### ### ####",
  },
  {
    code: "BR",
    name: "Brasil",
    dialCode: "+55",
    digits: 11,
    mask: "(##) ##### ####",
  },
  {
    code: "ES",
    name: "España",
    dialCode: "+34",
    digits: 9,
    mask: "### ### ###",
  },
  {
    code: "US",
    name: "Estados Unidos",
    dialCode: "+1",
    digits: 10,
    mask: "(###) ###-####",
  },
  {
    code: "CA",
    name: "Canadá",
    dialCode: "+1",
    digits: 10,
    mask: "(###) ###-####",
  },
];

const findCountry = (code: string, countries: PhoneCountry[]) =>
  countries.find((country) => country.code === code) ?? countries[0];

/** Solo los dígitos de un número escrito con espacios, guiones o paréntesis. */
export const phoneDigits = (value: string) => value.replace(/\D/g, "");

/**
 * Da formato a los dígitos con la máscara del país, sin pasar del largo
 * permitido: `formatPhone("912345678", "PE")` → `"912 345 678"`.
 */
export const formatPhone = (
  value: string,
  countryCode: string,
  countries: PhoneCountry[] = PHONE_COUNTRIES,
): string => {
  const country = findCountry(countryCode, countries);
  const digits = phoneDigits(value).slice(0, country.digits);
  if (!digits) return "";
  let result = "";
  let used = 0;
  for (const char of country.mask) {
    if (used >= digits.length) break;
    if (char === "#") {
      result += digits[used];
      used += 1;
    } else {
      result += char;
    }
  }
  return result;
};

/** `true` si el número tiene exactamente los dígitos del país. */
export const isValidPhone = (
  value: string,
  countryCode: string,
  countries: PhoneCountry[] = PHONE_COUNTRIES,
): boolean =>
  phoneDigits(value).length === findCountry(countryCode, countries).digits;

export interface PhoneInputLabels {
  /** Etiqueta del selector de país. */
  country: string;
  /** Error de formato, con `{country}` y `{digits}`. */
  invalid: string;
  /** Ayuda por defecto, con `{digits}`. */
  digitsHint: string;
}

export const DEFAULT_PHONE_INPUT_LABELS: PhoneInputLabels = {
  country: "País",
  invalid: "Número no válido para {country}: deben ser {digits} dígitos",
  digitsHint: "{digits} dígitos",
};

const interpolate = (
  template: string,
  values: Record<string, string | number>,
) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));

export interface PhoneInputProps {
  label?: string;
  /** Número nacional ya formateado (lo que devuelve `onChange`). */
  value: string;
  /** Código del país elegido (`"PE"`). */
  country: string;
  /** Recibe el número formateado con la máscara del país. */
  onChange: (value: string) => void;
  onCountryChange: (country: string) => void;
  /** Países del selector; por defecto `PHONE_COUNTRIES`. */
  countries?: PhoneCountry[];
  /** Error externo; tiene prioridad sobre el de formato. */
  error?: string;
  /** Advertencia que no bloquea el envío. */
  warning?: string;
  /** Ayuda bajo el campo; por defecto, los dígitos que pide el país. */
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  /** `name` del campo del número (el país va en `${name}-pais`). */
  name?: string;
  /**
   * Muestra el número completo con prefijo ("+51 912 345 678") cuando es
   * válido. Por defecto `true`.
   */
  showInternational?: boolean;
  /** Al salir del campo del número (para marcarlo como "tocado"). */
  onBlur?: () => void;
  onFocus?: () => void;
  className?: string;
  /** Textos de la interfaz; por defecto en español. */
  labels?: Partial<PhoneInputLabels>;
}

/**
 * Teléfono con país: selector de país (prefijo) y número que se formatea
 * mientras se escribe con la máscara del país. Valida la cantidad de dígitos
 * y, si es válido, muestra el número internacional. En el celular el selector
 * va arriba del número.
 */
const PhoneInput: React.FC<PhoneInputProps> = ({
  label = "Teléfono",
  value,
  country,
  onChange,
  onCountryChange,
  countries = PHONE_COUNTRIES,
  error,
  warning,
  hint,
  required = false,
  disabled = false,
  id,
  name,
  showInternational = true,
  onBlur,
  onFocus,
  className,
  labels: labelsProp,
}) => {
  const labels = { ...DEFAULT_PHONE_INPUT_LABELS, ...labelsProp };
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const selected = findCountry(country, countries);
  const valid = isValidPhone(value, selected.code, countries);
  const formatError =
    value && !valid
      ? interpolate(labels.invalid, {
          country: selected.name,
          digits: selected.digits,
        })
      : undefined;
  const shownError = error || formatError;

  const options = countries.map((item) => ({
    value: item.code,
    label: `${item.name} (${item.dialCode})`,
  }));

  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <div className={styles.row}>
        <div className={styles.country}>
          <Select
            label={labels.country}
            id={`${inputId}-pais`}
            name={name ? `${name}-pais` : undefined}
            value={selected.code}
            onChange={(code) => {
              onCountryChange(code);
              // Mismos dígitos con la máscara del nuevo país
              if (value) onChange(formatPhone(value, code, countries));
            }}
            options={options}
            disabled={disabled}
          />
        </div>
        <div className={styles.number}>
          <TextInput
            id={inputId}
            name={name}
            label={label}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            value={value}
            onChange={(next) =>
              onChange(formatPhone(next, selected.code, countries))
            }
            placeholder={selected.mask.replace(/#/g, "0")}
            error={shownError}
            warning={shownError ? undefined : warning}
            hint={
              hint ??
              interpolate(labels.digitsHint, { digits: selected.digits })
            }
            required={required}
            disabled={disabled}
            onBlur={onBlur}
            onFocus={onFocus}
          />
        </div>
      </div>
      {showInternational && valid && !shownError && (
        <p className={styles.international} aria-live="polite">
          <CheckIcon size="sm" />
          {selected.dialCode} {value}
        </p>
      )}
    </div>
  );
};

export default PhoneInput;
