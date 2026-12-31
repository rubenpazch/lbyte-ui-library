import React from "react";
import { uiMessagesEs, useUiMessages } from "@rubenpazch/shared";
import Autocomplete from "@rubenpazch/autocomplete";
import TextInput from "@rubenpazch/text-input";
import styles from "./IdentificationInput.module.css";
import {
  PeruIdentificationType,
  PERU_IDENTIFICATION_DOCS,
  formatIdentificationInput,
  getIdentificationPlaceholder,
} from "./peruvianIdentification";

export type IdentificationInputLabels = {
  documentType: string;
  selectDocumentType: string;
  documentTypeHint: string;
  identificationNumber: string;
  /** Nombre, descripción y ayuda de cada tipo de documento. */
  dni: string;
  dniDescription: string;
  dniHint: string;
  ce: string;
  ceDescription: string;
  ceHint: string;
  passport: string;
  passportDescription: string;
  passportHint: string;
};

/** Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos. */
export const DEFAULT_IDENTIFICATION_LABELS: IdentificationInputLabels =
  uiMessagesEs.identificationInput;

export interface IdentificationInputProps {
  /** Tipo de documento elegido: "dni", "ce" (carné de extranjería), "passport" o null. */
  documentType: PeruIdentificationType | null;
  /** Recibe el nuevo tipo. Al cambiarlo, el número se vacía (llama a `onIdentificationNumberChange("")`). */
  onDocumentTypeChange: (type: PeruIdentificationType | null) => void;
  /** Número del documento. */
  identificationNumber: string;
  /**
   * Recibe el número ya limpio según el tipo: solo dígitos (DNI) o letras y dígitos en
   * mayúsculas, recortado al largo máximo del documento.
   */
  onIdentificationNumberChange: (value: string) => void;
  /** Error del campo de tipo de documento. */
  documentTypeError?: string;
  /** Error del campo de número (p. ej. "El DNI debe tener 8 dígitos"). */
  identificationNumberError?: string;
  required?: boolean;
  disabled?: boolean;
  /** Textos de la interfaz; por defecto en español. */
  labels?: Partial<IdentificationInputLabels>;
  /** Prefijo de los ids de ambos campos. */
  id?: string;
  /** `name` del campo de número (el tipo usa `${name}-tipo`). */
  name?: string;
  className?: string;
}

/**
 * Tipo y número de documento peruano (DNI, CE, RUC o pasaporte), con la longitud y el formato de cada uno.
 * El `ref` apunta al campo del número de documento.
 */
const IdentificationInput = React.forwardRef<
  HTMLInputElement,
  IdentificationInputProps
>(function IdentificationInput(
  {
    documentType,
    onDocumentTypeChange,
    identificationNumber,
    onIdentificationNumberChange,
    documentTypeError,
    identificationNumberError,
    required = false,
    disabled = false,
    labels: labelsProp,
    id,
    name,
    className = "",
  },
  ref,
) {
  const labels = useUiMessages("identificationInput", labelsProp);
  // Textos de cada tipo en el idioma activo (los datos exportados quedan en castellano)
  const docText = (type: PeruIdentificationType) => ({
    label: labels[type],
    description: labels[`${type}Description`],
    hint: labels[`${type}Hint`],
  });
  const generatedId = React.useId();
  const baseId = id ?? generatedId;
  const selectedDoc = documentType
    ? PERU_IDENTIFICATION_DOCS[documentType]
    : null;

  const handleIdentificationChange = (value: string) => {
    // Format input according to document type
    if (documentType) {
      const formatted = formatIdentificationInput(documentType, value);
      onIdentificationNumberChange(formatted);
    } else {
      onIdentificationNumberChange(value);
    }
  };

  const documentTypeOptions = Object.values(PERU_IDENTIFICATION_DOCS).map(
    (doc) => ({
      value: doc.type,
      label: docText(doc.type).label,
      description: docText(doc.type).description,
    }),
  );

  return (
    <div
      className={[styles.container, className].filter(Boolean).join(" ")}
      data-testid="identification-input"
    >
      {/* Document Type Selection */}
      <Autocomplete
        id={`${baseId}-tipo`}
        name={name ? `${name}-tipo` : undefined}
        label={labels.documentType}
        value={documentType}
        onChange={(value) => {
          onDocumentTypeChange(value as PeruIdentificationType | null);
          // Reset identification number when changing document type
          onIdentificationNumberChange("");
        }}
        options={documentTypeOptions}
        placeholder={labels.selectDocumentType}
        error={documentTypeError}
        required={required}
        disabled={disabled}
        hint={labels.documentTypeHint}
        searchable={false}
        clearable
      />

      {/* Identification Number Input */}
      {documentType && selectedDoc && (
        <TextInput
          ref={ref}
          id={`${baseId}-numero`}
          name={name}
          label={`${labels.identificationNumber} - ${docText(selectedDoc.type).label}`}
          value={identificationNumber}
          onChange={handleIdentificationChange}
          placeholder={getIdentificationPlaceholder(documentType)}
          error={identificationNumberError}
          hint={docText(documentType).hint}
          required={required}
          disabled={disabled}
          maxLength={selectedDoc.maxLength}
          type={selectedDoc.alphanumeric ? "text" : "tel"}
          autoComplete="off"
        />
      )}
    </div>
  );
});

export default IdentificationInput;
