import React from "react";
import {
  type SizeProp,
  uiMessagesEs,
  useUiMessages,
  useUiLocale,
  DEFAULT_INTL_LOCALE,
} from "@rubenpazch/shared";
import Select from "@rubenpazch/select";
import TextInput from "@rubenpazch/text-input";
import { CheckIcon } from "@rubenpazch/icons";
import styles from "./PhoneInput.module.css";

/** Un país del selector de `PhoneInput`. */
export interface PhoneCountry {
  /** Código ISO 3166-1 alfa-2: `PE`, `MX`… */
  code: string;
  /**
   * Nombre que se muestra. Por defecto sale de `Intl.DisplayNames` en el idioma
   * activo ("Perú" / "Peru"); ponlo solo para cambiarlo.
   */
  name?: string;
  /** Prefijo internacional: `+51`. */
  dialCode: string;
  /** Dígitos del número nacional (sin prefijo). */
  digits: number;
  /** Máscara de presentación: cada `#` es un dígito. */
  mask: string;
  /**
   * Número de ejemplo, solo dígitos (`"912345678"`): se muestra con la máscara
   * como guía en el campo vacío. Sin él, la máscara con ceros.
   */
  example?: string;
}

/** Países disponibles por defecto. Perú primero. */
export const PHONE_COUNTRIES: PhoneCountry[] = [
  {
    code: "PE",
    dialCode: "+51",
    digits: 9,
    mask: "### ### ###",
    example: "912345678",
  },
  {
    code: "MX",
    dialCode: "+52",
    digits: 10,
    mask: "### ### ####",
    example: "5551234567",
  },
  {
    code: "CO",
    dialCode: "+57",
    digits: 10,
    mask: "### ### ####",
    example: "3001234567",
  },
  {
    code: "CL",
    dialCode: "+56",
    digits: 9,
    mask: "# #### ####",
    example: "912345678",
  },
  {
    code: "AR",
    dialCode: "+54",
    digits: 10,
    mask: "### ### ####",
    example: "9112345678",
  },
  {
    code: "BR",
    dialCode: "+55",
    digits: 11,
    mask: "(##) ##### ####",
    example: "11999998888",
  },
  {
    code: "ES",
    dialCode: "+34",
    digits: 9,
    mask: "### ### ###",
    example: "612345678",
  },
  {
    code: "US",
    dialCode: "+1",
    digits: 10,
    mask: "(###) ###-####",
    example: "2015550123",
  },
  {
    code: "CA",
    dialCode: "+1",
    digits: 10,
    mask: "(###) ###-####",
    example: "2015550123",
  },
];

const findCountry = (code: string, countries: PhoneCountry[]) =>
  countries.find((country) => country.code === code) ?? countries[0];

/** Nombre del país en el idioma indicado: `countryName({ code: "PE" }, "en-US")` → "Peru". */
export const countryName = (
  country: Pick<PhoneCountry, "code" | "name">,
  intlLocale: string = DEFAULT_INTL_LOCALE,
): string => {
  if (country.name) return country.name;
  try {
    return (
      new Intl.DisplayNames([intlLocale], { type: "region" }).of(
        country.code,
      ) ?? country.code
    );
  } catch {
    return country.code;
  }
};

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

/** Textos de `PhoneInput`. */
export interface PhoneInputLabels {
  /** Etiqueta del campo del número (si no se pasa `label`). */
  label: string;
  /** Etiqueta del selector de país. */
  country: string;
  /** Error de formato, con `{country}` y `{digits}`. */
  invalid: string;
  /** Ayuda por defecto, con `{digits}`. */
  digitsHint: string;
}

/** Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos. */
export const DEFAULT_PHONE_INPUT_LABELS: PhoneInputLabels =
  uiMessagesEs.phoneInput;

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
  /** Recibe el código del país elegido en el selector (`"PE"`, `"US"`…). */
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
  /** Al salir del número o del país (para marcarlo como "tocado"). */
  onBlur?: () => void;
  /** Al entrar al número o al país. */
  onFocus?: () => void;
  className?: string;
  /** Textos de la interfaz; por defecto en español. */
  labels?: Partial<PhoneInputLabels>;
  /**
   * Tamaño del selector de país y del número: `sm`, `md` (por defecto) o `lg`. Miden lo
   * mismo que TextInput y Select del mismo tamaño.
   */
  size?: SizeProp;
}

/**
 * Teléfono con país: selector de país (prefijo) y número que se formatea
 * mientras se escribe con la máscara del país. Valida la cantidad de dígitos
 * y, si es válido, muestra el número internacional. En el celular el selector
 * va arriba del número.
 */
const PhoneInput: React.FC<PhoneInputProps> = ({
  label,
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
  size,
}) => {
  const labels = useUiMessages("phoneInput", labelsProp);
  const { intlLocale } = useUiLocale();
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const selected = findCountry(country, countries);
  const valid = isValidPhone(value, selected.code, countries);
  const formatError =
    value && !valid
      ? interpolate(labels.invalid, {
          country: countryName(selected, intlLocale),
          digits: selected.digits,
        })
      : undefined;
  const shownError = error || formatError;

  const options = countries.map((item) => ({
    value: item.code,
    label: `${countryName(item, intlLocale)} (${item.dialCode})`,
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
            onBlur={onBlur}
            onFocus={onFocus}
            disabled={disabled}
            size={size}
          />
        </div>
        <div className={styles.number}>
          <TextInput
            id={inputId}
            name={name}
            label={label ?? labels.label}
            type="tel"
            size={size}
            inputMode="tel"
            autoComplete="tel-national"
            value={value}
            onChange={(next) =>
              onChange(formatPhone(next, selected.code, countries))
            }
            placeholder={
              selected.example
                ? formatPhone(selected.example, selected.code, countries)
                : selected.mask.replace(/#/g, "0")
            }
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
