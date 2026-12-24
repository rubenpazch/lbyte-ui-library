import * as React from "react";
import { useState, useEffect, useRef, useMemo } from "react";
import { ChevronIcon, CheckIcon, CloseIcon } from "@rubenpazch/icons";
import LoadingSpinner from "@rubenpazch/loading-spinner";
import {
  mergeRefs,
  normalizeSize,
  useFieldIds,
  useUiMessages,
  type SizeProp,
  useFloatingPanel,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./Autocomplete.module.css";

export type AutocompleteSize = SizeProp;

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

/** Una opción de `Autocomplete`. */
export interface AutocompleteOption {
  /** Valor que recibe la app al elegirla (único en la lista). */
  value: string | number;
  label: string;
  /** Segunda línea con más detalle; también se busca en ella. */
  description?: string;
  disabled?: boolean;
  /** Datos propios de la app que viajan con la opción; el componente no los usa. */
  metadata?: Record<string, any>;
}

export interface AutocompleteProps {
  /** id del input; si no se pasa se genera uno. */
  id?: string;
  /** name del input. */
  name?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`):
   * `placeholder`, `create`, `noResults`, `loading`, `clear`, `open` y `close`.
   */
  labels?: Partial<UiMessages["autocomplete"]>;
  label?: string;
  /** `value` de la opción elegida, o null si no hay ninguna. Con `freeSolo`, el texto escrito. */
  value: string | number | null;
  /**
   * Recibe el `value` de la opción elegida y la opción completa, o null al limpiar. Con
   * `freeSolo` recibe también el texto en cada cambio (sin opción).
   */
  onChange: (
    value: string | number | null,
    option?: AutocompleteOption,
  ) => void;
  /**
   * Opciones `{ value, label, description?, disabled?, metadata? }`. Sin `onSearch`, se
   * filtran aquí por `label` y `description`; con `onSearch`, se muestran tal cual llegan.
   */
  options: AutocompleteOption[];
  placeholder?: string;
  error?: string;
  warning?: string;
  hint?: string;
  required?: boolean;
  disabled?: boolean;
  /** Muestra un indicador de carga (p. ej. mientras `onSearch` trae resultados). */
  loading?: boolean;
  /** Se puede escribir para filtrar (por defecto true). Con false funciona como un Select. */
  searchable?: boolean;
  /** Muestra el botón × para limpiar cuando hay valor (por defecto true). */
  clearable?: boolean;
  /** Icono dentro del campo, a la izquierda. */
  icon?: React.ReactNode;
  className?: string;
  /** Alto máximo de la lista, en unidades CSS (por defecto "300px"). */
  maxHeight?: string;
  /**
   * Muestra la opción "Crear «…»" con lo escrito (también con Enter si no hay opción
   * resaltada) y recibe el texto. La app crea el registro y lo elige con `onChange`.
   */
  onCreate?: (searchTerm: string) => void;
  /**
   * Búsqueda en el servidor: recibe lo escrito (tras `debounceMs` y desde
   * `minSearchLength` letras) y la app actualiza `options`. Desactiva el filtro local.
   */
  onSearch?: (searchTerm: string) => void;
  readOnly?: boolean;
  /** Dibuja cada opción a medida; recibe la opción y si está elegida. */
  renderOption?: (
    option: AutocompleteOption,
    isSelected: boolean,
  ) => React.ReactNode;
  onBlur?: () => void;
  onFocus?: () => void;
  /** Texto de la opción de crear; equivale a `labels.create`. */
  createLabel?: string;
  /** Texto cuando no hay resultados; equivale a `labels.noResults`. */
  noResultsText?: string;
  /** Texto mientras carga; equivale a `labels.loading`. */
  loadingText?: string;
  /** Resalta en negrita la parte de cada opción que coincide con lo escrito (por defecto true). */
  highlightMatch?: boolean;
  /** Letras mínimas antes de filtrar o llamar a `onSearch` (por defecto 0). */
  minSearchLength?: number;
  /** Espera en ms tras la última tecla antes de llamar a `onSearch` (por defecto 300). */
  debounceMs?: number;
  /** La lista sigue abierta tras elegir una opción, y lo escrito no se borra al salir. */
  keepListOpen?: boolean;
  /**
   * Lado preferido de la lista: bottom (por defecto) o top. Si ahí no cabe y en el otro hay más
   * lugar, se abre en el otro. Ningún contenedor la recorta: ni Modal, ni Drawer, ni una tabla.
   */
  position?: "bottom" | "top";
  /**
   * Contenido junto a la etiqueta, a la derecha: un botón de ayuda ("?"), un enlace…
   * No va dentro del `<label>`.
   */
  labelAction?: React.ReactNode;
  /**
   * Texto libre con sugerencias: el valor es lo escrito (`onChange(texto)` en cada cambio) y las
   * opciones solo ayudan a completarlo. Útil para un destinatario que puede ser un usuario de la
   * lista o un nombre externo. Escape, Tab y salir del campo no borran lo escrito.
   */
  freeSolo?: boolean;
  /**
   * Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que
   * TextInput y Select del mismo tamaño.
   */
  size?: AutocompleteSize;
  /**
   * Nombre accesible cuando no hay `label` visible (una celda de tabla, por ejemplo). Con
   * `label`, la etiqueta manda.
   */
  "aria-label"?: string;
}
// Helper function to highlight matching text
const highlightMatchText = (
  text: string,
  search: string,
  shouldHighlight: boolean = true,
) => {
  if (!shouldHighlight || !search || !text) return text;

  const regex = new RegExp(
    `(${search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi",
  );
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark key={index} className={styles.highlight}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
};
/** Selector con búsqueda (combobox accesible): filtra mientras se escribe, teclado completo. */
const Autocomplete = React.forwardRef<HTMLInputElement, AutocompleteProps>(
  function Autocomplete(
    {
      id,
      name,
      labels,
      label,
      labelAction,
      freeSolo = false,
      size,
      "aria-label": ariaLabel,
      value,
      onChange,
      options = [],
      placeholder,
      error,
      warning,
      hint,
      required = false,
      disabled = false,
      loading = false,
      searchable = true,
      clearable = true,
      icon,
      className = "",
      maxHeight = "300px",
      onCreate,
      onSearch,
      readOnly = false,
      renderOption,
      onBlur,
      onFocus,
      createLabel,
      noResultsText,
      loadingText,
      highlightMatch = true,
      minSearchLength = 0,
      debounceMs = 300,
      keepListOpen = false,
      position = "bottom",
    },
    forwardedRef,
  ) {
    const text = useUiMessages("autocomplete", labels, {
      placeholder,
      create: createLabel,
      noResults: noResultsText,
      loading: loadingText,
    });
    const field = useFieldIds({
      id,
      name,
      required,
      error,
      warning: !error ? warning : undefined,
      hint: hint && !error && !warning ? hint : undefined,
    });
    const sizeClass = {
      sm: styles.sizeSm,
      md: undefined,
      lg: styles.sizeLg,
    }[normalizeSize(size)];
    const listboxId = `${field.inputId}-opciones`;
    const optionId = (i: number) => `${field.inputId}-opcion-${i}`;
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [isFocused, setIsFocused] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const optionRefs = useRef<(HTMLDivElement | null)[]>([]);
    // Solo el teclado desplaza la lista hasta la opción marcada: con el mouse ya está a la vista,
    // y desplazarla bajo el puntero hacía que un clic cayera en otra opción o en ninguna.
    const scrollToHighlighted = useRef(false);

    // Get selected option
    const selectedOption = options.find((opt) => opt.value === value);

    // Filter options based on search
    const filteredOptions = useMemo(() => {
      // When using external search (onSearch provided), don't filter locally
      // The parent component is responsible for filtering via onSearch callback
      if (onSearch) return options;

      if (!searchable || searchTerm.length < minSearchLength) return options;

      const lowerSearch = searchTerm.toLowerCase();
      return options.filter(
        (opt) =>
          opt.label.toLowerCase().includes(lowerSearch) ||
          opt.description?.toLowerCase().includes(lowerSearch),
      );
    }, [options, searchTerm, searchable, minSearchLength, onSearch]);

    // Display value in input
    const displayValue = useMemo(() => {
      if (freeSolo) {
        if (isFocused || isOpen) return searchTerm;
        return selectedOption?.label ?? (value == null ? "" : String(value));
      }
      if (searchable && isOpen) return searchTerm;
      return selectedOption?.label || "";
    }, [
      freeSolo,
      isFocused,
      isOpen,
      searchable,
      searchTerm,
      selectedOption,
      value,
    ]);

    // Call onSearch with debounce
    useEffect(() => {
      if (!onSearch || searchTerm.length < minSearchLength) return;

      const timer = setTimeout(() => {
        onSearch(searchTerm);
      }, debounceMs);

      return () => clearTimeout(timer);
    }, [searchTerm, onSearch, debounceMs, minSearchLength]);

    // Close dropdown on outside click
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
          setIsFocused(false);
          if (!keepListOpen && !freeSolo) {
            setSearchTerm("");
          }
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, [keepListOpen, freeSolo]);

    // La opción marcada con el teclado se desplaza a la vista
    useEffect(() => {
      if (!scrollToHighlighted.current) return;
      scrollToHighlighted.current = false;
      optionRefs.current[highlightedIndex]?.scrollIntoView({
        block: "nearest",
      });
    }, [highlightedIndex]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setSearchTerm(newValue);
      // Texto libre: lo escrito es el valor.
      if (freeSolo) onChange(newValue === "" ? null : newValue);

      if (!isOpen) {
        setIsOpen(true);
      }

      setHighlightedIndex(-1);
    };

    const handleInputFocus = () => {
      if (disabled || readOnly) return;
      // Texto libre: se sigue editando lo que ya hay, no se empieza en blanco.
      if (freeSolo) setSearchTerm(value == null ? "" : String(value));
      setIsFocused(true);
      setIsOpen(true);
      onFocus?.();
    };

    const handleInputBlur = () => {
      // Delay to allow click on dropdown
      setTimeout(() => {
        if (!containerRef.current?.contains(document.activeElement)) {
          setIsFocused(false);
          if (freeSolo) setIsOpen(false);
          if (!keepListOpen && !freeSolo) {
            setSearchTerm("");
          }
          onBlur?.();
        }
      }, 200);
    };

    const handleSelect = (option: AutocompleteOption) => {
      if (option.disabled) return;

      onChange(option.value, option);
      setSearchTerm(freeSolo ? String(option.value) : "");
      // Texto libre: tras elegir se muestra la etiqueta de la opción.
      if (freeSolo) setIsFocused(false);
      setHighlightedIndex(-1);
      if (!keepListOpen) {
        setIsOpen(false);
      }
      inputRef.current?.blur();
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      onChange(null);
      setSearchTerm("");
      setIsOpen(false);
      inputRef.current?.focus();
    };

    const handleToggle = () => {
      if (disabled || readOnly) return;

      const newIsOpen = !isOpen;
      setIsOpen(newIsOpen);

      if (newIsOpen) {
        inputRef.current?.focus();
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (disabled || readOnly) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          } else {
            scrollToHighlighted.current = true;
            setHighlightedIndex((prev) =>
              prev < filteredOptions.length - 1 ? prev + 1 : prev,
            );
          }
          break;

        case "ArrowUp":
          e.preventDefault();
          if (isOpen) {
            scrollToHighlighted.current = true;
            setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
          }
          break;

        case "Enter":
          e.preventDefault();
          if (
            isOpen &&
            highlightedIndex >= 0 &&
            filteredOptions[highlightedIndex]
          ) {
            handleSelect(filteredOptions[highlightedIndex]);
          } else if (freeSolo) {
            setIsOpen(false);
          } else if (isOpen && onCreate && searchTerm.trim()) {
            onCreate(searchTerm.trim());
            setIsOpen(false);
            setSearchTerm("");
          }
          break;

        case "Escape":
          e.preventDefault();
          // Con la lista abierta cierra solo la lista: no llega al Modal o Drawer que la contiene
          if (listShown) e.stopPropagation();
          setIsOpen(false);
          if (!freeSolo) setSearchTerm("");
          inputRef.current?.blur();
          break;

        case "Tab":
          setIsOpen(false);
          if (!freeSolo) setSearchTerm("");
          break;
      }
    };

    // Texto libre: sin sugerencias que mostrar, la lista no se abre
    const listShown =
      isOpen &&
      !disabled &&
      !readOnly &&
      !(freeSolo && !loading && filteredOptions.length === 0);

    useFloatingPanel({
      open: listShown,
      anchorRef: containerRef,
      panelRef: dropdownRef,
      side: position,
      matchWidth: true,
      maxHeight,
      scrollSelector: '[role="listbox"]',
      onAnchorHidden: () => setIsOpen(false),
    });

    const getInputClassName = () => {
      return classNames(
        styles.input,
        icon ? styles.inputWithIcon : undefined,
        clearable && value ? styles.inputWithClear : styles.inputWithoutClear,
        readOnly ? styles.inputReadOnly : undefined,
        error ? styles.inputError : undefined,
        warning && !error ? styles.inputWarning : undefined,
        isFocused && !error && !warning ? styles.inputFocused : undefined,
      );
    };

    return (
      <div
        className={classNames(styles.container, sizeClass, className)}
        data-size={normalizeSize(size)}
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

        {/* Input Container */}
        <div ref={containerRef} className={styles.inputWrapper}>
          {/* Left Icon */}
          {icon && <div className={styles.iconLeft}>{icon}</div>}

          {/* Input Field */}
          <input
            ref={mergeRefs(inputRef, forwardedRef)}
            {...field.controlProps}
            aria-label={label ? undefined : ariaLabel}
            name={name}
            required={required}
            role="combobox"
            aria-expanded={listShown}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              isOpen &&
              highlightedIndex >= 0 &&
              highlightedIndex < filteredOptions.length
                ? optionId(highlightedIndex)
                : undefined
            }
            autoComplete="off"
            type="text"
            value={displayValue}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            onKeyDown={handleKeyDown}
            placeholder={text.placeholder}
            disabled={disabled}
            readOnly={readOnly || !searchable}
            className={getInputClassName()}
            data-testid="autocomplete-input"
            data-has-error={error ? "true" : "false"}
            data-has-warning={warning ? "true" : "false"}
            data-is-focused={isFocused ? "true" : "false"}
          />

          {/* Right Icons */}
          <div className={styles.rightIcons}>
            {loading && <LoadingSpinner size="sm" variant="dots" inline />}

            {clearable && value && !loading && !disabled && (
              <button
                type="button"
                onClick={handleClear}
                className={styles.clearButton}
                data-testid="autocomplete-clear"
                aria-label={text.clear}
              >
                <CloseIcon className={styles.clearIcon} />
              </button>
            )}

            <button
              type="button"
              onClick={handleToggle}
              className={styles.toggleButton}
              disabled={disabled}
              data-testid="autocomplete-toggle"
              aria-label={isOpen ? text.close : text.open}
              aria-expanded={isOpen}
              tabIndex={-1}
            >
              <ChevronIcon
                className={classNames(
                  styles.toggleIcon,
                  isOpen && styles.toggleIconOpen,
                )}
              />
            </button>
          </div>

          {/* Dropdown */}
          {listShown && (
            <div
              ref={dropdownRef}
              className={classNames(styles.floatingList, sizeClass)}
              style={{ maxHeight }}
              // El campo conserva el foco al presionar en la lista: un clic lento (más de lo que
              // espera el blur) o arrastrar su barra de desplazamiento no la cierran.
              onMouseDown={(e) => e.preventDefault()}
              data-testid="autocomplete-dropdown"
            >
              {/* Loading State */}
              {loading && filteredOptions.length === 0 && (
                <div className={styles.loadingState}>
                  <LoadingSpinner
                    size="sm"
                    variant="spinner"
                    className={styles.loadingSpinner}
                  />
                  <span className={styles.loadingText}>{text.loading}</span>
                </div>
              )}

              {/* Options List */}
              <div
                id={listboxId}
                role="listbox"
                // Se recorre con las flechas desde el campo; con desplazamiento, Chrome la
                // agregaría al orden de Tab
                tabIndex={-1}
                aria-label={label ?? ariaLabel}
                className={styles.floatingOptions}
              >
                {!loading && filteredOptions.length > 0 && (
                  <>
                    {filteredOptions.map((option, index) => {
                      const isSelected = option.value === value;
                      const isHighlighted = index === highlightedIndex;

                      return (
                        <div
                          key={option.value}
                          id={optionId(index)}
                          role="option"
                          aria-selected={isSelected}
                          aria-disabled={option.disabled || undefined}
                          ref={(el) => {
                            optionRefs.current[index] = el;
                          }}
                          onClick={() => handleSelect(option)}
                          onMouseEnter={() => setHighlightedIndex(index)}
                          className={classNames(
                            styles.option,
                            option.disabled && styles.optionDisabled,
                            isHighlighted && styles.optionHighlighted,
                            isSelected && styles.optionSelected,
                          )}
                          data-testid={`autocomplete-option-${option.value}`}
                          data-disabled={option.disabled ? "true" : "false"}
                          data-selected={isSelected ? "true" : "false"}
                          data-highlighted={isHighlighted ? "true" : "false"}
                        >
                          {renderOption ? (
                            renderOption(option, isSelected)
                          ) : (
                            <>
                              <div className={styles.optionContent}>
                                <div className={styles.optionLabel}>
                                  {highlightMatchText(
                                    option.label,
                                    searchTerm,
                                    highlightMatch,
                                  )}
                                </div>
                                {option.description && (
                                  <div className={styles.optionDescription}>
                                    {option.description}
                                  </div>
                                )}
                              </div>
                              {isSelected && (
                                <CheckIcon className={styles.optionCheckIcon} />
                              )}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </>
                )}
              </div>

              {/* Create New Option */}
              {onCreate && !freeSolo && searchTerm && (
                <div
                  onClick={() => {
                    onCreate(searchTerm.trim());
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                  className={classNames(
                    styles.createOption,
                    filteredOptions.length > 0 && styles.createOptionWithBorder,
                    highlightedIndex === filteredOptions.length &&
                      styles.createOptionHighlighted,
                  )}
                  data-testid="autocomplete-create"
                >
                  <span className={styles.createIcon}>+</span>
                  <span className={styles.createText}>
                    {text.create} "{searchTerm}"
                  </span>
                </div>
              )}

              {/* No Results */}
              {!loading && filteredOptions.length === 0 && !onCreate && (
                <div className={styles.noResults}>{text.noResults}</div>
              )}
            </div>
          )}
        </div>

        {/* Hint */}
        {hint && !error && !warning && (
          <p id={field.hintId} className={styles.hint}>
            {hint}
          </p>
        )}

        {/* Warning */}
        {warning && !error && (
          <p id={field.warningId} className={styles.warning}>
            <svg
              aria-hidden="true"
              className={styles.warningIcon}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {warning}
          </p>
        )}

        {/* Error */}
        {error && (
          <p id={field.errorId} className={styles.error} role="alert">
            <svg
              aria-hidden="true"
              className={styles.errorIcon}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}
      </div>
    );
  },
);

Autocomplete.displayName = "Autocomplete";

export default Autocomplete;
