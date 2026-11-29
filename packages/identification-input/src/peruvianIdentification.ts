import { uiMessagesEs } from "@rubenpazch/shared";

// Textos en castellano; el componente los toma del idioma activo.
const textos = uiMessagesEs.identificationInput;

export type PeruIdentificationType = "dni" | "ce" | "passport";

export type PeruIdentificationDoc = {
  type: PeruIdentificationType;
  label: string;
  description: string;
  maxLength: number;
  alphanumeric: boolean;
  placeholder: string;
  hint: string;
};

export const PERU_IDENTIFICATION_DOCS: Record<
  PeruIdentificationType,
  PeruIdentificationDoc
> = {
  dni: {
    type: "dni",
    label: textos.dni,
    description: textos.dniDescription,
    maxLength: 8,
    alphanumeric: false,
    placeholder: "12345678",
    hint: textos.dniHint,
  },
  ce: {
    type: "ce",
    label: textos.ce,
    description: textos.ceDescription,
    maxLength: 9,
    alphanumeric: false,
    placeholder: "123456789",
    hint: textos.ceHint,
  },
  passport: {
    type: "passport",
    label: textos.passport,
    description: textos.passportDescription,
    maxLength: 12,
    alphanumeric: true,
    placeholder: "A1234567",
    hint: textos.passportHint,
  },
};

export const formatIdentificationInput = (
  type: PeruIdentificationType,
  value: string,
): string => {
  const doc = PERU_IDENTIFICATION_DOCS[type];
  if (!doc) return value;

  const normalized = doc.alphanumeric
    ? value.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()
    : value.replace(/\D/g, "");

  return normalized.slice(0, doc.maxLength);
};

export const getIdentificationPlaceholder = (
  type: PeruIdentificationType,
): string => {
  return PERU_IDENTIFICATION_DOCS[type]?.placeholder ?? "";
};

export const getIdentificationHint = (type: PeruIdentificationType): string => {
  return PERU_IDENTIFICATION_DOCS[type]?.hint ?? "";
};
