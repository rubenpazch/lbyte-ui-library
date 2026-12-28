import React, { useState, useRef, useEffect } from "react";
import Button from "@rubenpazch/button";
import IconButton from "@rubenpazch/icon-button";
import { CalendarIcon, ChevronIcon, ErrorIcon } from "@rubenpazch/icons";
import {
  datePlaceholder,
  formatLocalDate,
  formatMessage,
  formatMonthYear,
  mergeRefs,
  normalizeSize,
  parseISODate,
  parseLocalDate,
  toISODate,
  MOBILE_QUERY,
  useClickOutside,
  useEscapeKey,
  useFieldIds,
  useFloatingPanel,
  useFocusTrap,
  useLockBodyScroll,
  useMediaQuery,
  shortMonths,
  shortWeekdays,
  useUiLocale,
  useUiMessages,
  getUiMessages,
  uiLocaleOf,
  type SizeProp,
} from "@rubenpazch/shared";
import styles from "./DateInput.module.css";

/** Textos del calendario (accesibilidad y botones). */
export interface DateInputLabels {
  openCalendar: string;
  previousMonth: string;
  nextMonth: string;
  today: string;
  clear: string;
  calendar: string;
  /** Cerrar el calendario a pantalla completa (móvil). */
  close: string;
  /** Lo que hace el título del mes: se lee después de "marzo de 2026". */
  chooseMonth: string;
  previousYear: string;
  nextYear: string;
  /** Flechas de la lista de años. */
  previousYears: string;
  nextYears: string;
  /** Aviso cuando lo escrito no es una fecha. Marcador: `{typed}`. */
  invalid: string;
  /** Avisos cuando la fecha escrita no se puede elegir. Marcadores: `{typed}`, `{min}`, `{max}`. */
  outOfRange: string;
  belowMin: string;
  aboveMax: string;
}

/** Lo que muestra el calendario. */
type View = "days" | "months" | "years";
/** Años por página, y cuántos van antes del que se está viendo: casi siempre se busca hacia atrás. */
const YEARS = 20;
const YEARS_BEFORE = 15;

export interface DateInputProps {
  /** id del input; si no se pasa se genera uno (la etiqueta se asocia sola). */
  id?: string;
  /** name del input (formularios nativos, react-hook-form…). */
  name?: string;
  /** Etiqueta visible. */
  label?: string;
  /** Fecha en formato ISO `AAAA-MM-DD`, o cadena vacía. */
  value: string;
  /** Recibe la fecha en ISO `AAAA-MM-DD` (o "" al limpiar). */
  onChange: (date: string) => void;
  /** Por defecto el formato del idioma: "DD/MM/AAAA" en español. */
  placeholder?: string;
  /** Mensaje de error; marca el campo como inválido. */
  error?: string;
  /** Campo obligatorio. */
  required?: boolean;
  /** Campo deshabilitado. */
  disabled?: boolean;
  /** Se ve la fecha, pero no se puede cambiar ni abrir el calendario. */
  readOnly?: boolean;
  /** Fecha mínima seleccionable (ISO). */
  minDate?: string;
  /** Fecha máxima seleccionable (ISO). */
  maxDate?: string;
  /** Clase extra para el contenedor. */
  className?: string;
  /** Texto de ayuda. */
  hint?: string;
  /**
   * Idioma y formato: `es` (día/mes) o `en` (mes/día). Por defecto, el de
   * `UiLocaleProvider` (sin proveedor, `es-PE`).
   */
  locale?: string;
  /** Textos del calendario; por defecto en el idioma de `locale` o del proveedor. */
  labels?: Partial<DateInputLabels>;
  /**
   * En pantallas pequeñas (< 640 px) el calendario se abre a pantalla completa y vuelve al
   * campo al elegir la fecha. Por defecto true.
   */
  mobileFullScreen?: boolean;
  /**
   * Tamaño: `sm` (filas compactas, tablas), `md` (por defecto) o `lg`. Mide lo mismo que
   * TextInput y Select del mismo tamaño.
   */
  size?: SizeProp;
}

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

/**
 * Campo de fecha con calendario desplegable. Se escribe en el formato del idioma
 * (DD/MM/AAAA en español) y devuelve siempre ISO `AAAA-MM-DD`, en hora local. El título del mes
 * abre la lista de años y meses, para llegar rápido a una fecha lejana. Si lo escrito no es una
 * fecha o está fuera de `minDate`/`maxDate`, vuelve la anterior y el campo lo dice.
 */
const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  function DateInput(
    {
      id,
      name,
      label,
      value,
      onChange,
      placeholder,
      error,
      required = false,
      disabled = false,
      readOnly = false,
      minDate,
      maxDate,
      className = "",
      hint,
      locale: localeProp,
      labels,
      mobileFullScreen = true,
      size,
    },
    ref,
  ) {
    // Sin `locale` propio, el idioma y el formato del proveedor (UiLocaleProvider)
    const ui = useUiLocale();
    const locale = localeProp ?? ui.intlLocale;
    const text: DateInputLabels = useUiMessages(
      "dateInput",
      localeProp ? getUiMessages(uiLocaleOf(localeProp)).dateInput : undefined,
      labels,
    );
    const dayNames = React.useMemo(() => shortWeekdays(locale), [locale]);
    /** Por qué no se tomó lo que se escribió. */
    const [notice, setNotice] = useState("");
    const warning = error ? "" : notice;
    const field = useFieldIds({
      id,
      name,
      required,
      error,
      warning: warning || undefined,
      hint: hint && !error && !warning ? hint : undefined,
    });
    const locked = disabled || readOnly;
    const calendarId = `${field.inputId}-calendario`;

    const [isOpen, setIsOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState<Date>(() => {
      const date = parseISODate(value);
      if (date) return date;
      // Sin fecha, el mes de hoy; si hoy no se puede elegir, el límite más cercano.
      const now = new Date();
      const iso = toISODate(now);
      const limit =
        maxDate && iso > maxDate
          ? maxDate
          : minDate && iso < minDate
            ? minDate
            : "";
      return parseISODate(limit) ?? now;
    });
    const [view, setView] = useState<View>("days");
    const [firstYear, setFirstYear] = useState(0);
    const [inputValue, setInputValue] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Al cerrar con Escape devolvemos el foco al input sin que onFocus lo vuelva a abrir.
    const skipOpenOnFocus = useRef(false);
    useClickOutside(containerRef, () => setIsOpen(false), isOpen);
    useEscapeKey(() => {
      setIsOpen(false);
      skipOpenOnFocus.current = true;
      inputRef.current?.focus();
    }, isOpen);

    // Móvil: calendario a pantalla completa, sin scroll detrás y con el foco dentro.
    const calendarRef = useRef<HTMLDivElement>(null);
    const esMovil = useMediaQuery(MOBILE_QUERY);
    const fullScreen = mobileFullScreen && esMovil;
    const abiertoCompleto = isOpen && fullScreen && !locked;
    useEffect(() => {
      if (!abiertoCompleto) return;
      // Al cerrar, el foco vuelve al campo (useFocusTrap): que eso no lo reabra.
      return () => {
        skipOpenOnFocus.current = true;
        setTimeout(() => {
          skipOpenOnFocus.current = false;
        }, 0);
      };
    }, [abiertoCompleto]);
    useLockBodyScroll(abiertoCompleto);
    useFocusTrap(calendarRef, abiertoCompleto);
    const fieldRef = useRef<HTMLDivElement>(null);
    useFloatingPanel({
      open: isOpen && !locked,
      anchorRef: fieldRef,
      panelRef: calendarRef,
      fallbackSides: ["top", "right", "left"],
      gap: 8,
      fullScreen,
      onAnchorHidden: () => setIsOpen(false),
    });

    useEffect(() => {
      if (!isOpen) setView("days");
    }, [isOpen]);

    // Al pasar de años a meses y a días desaparece el botón pulsado: el foco sigue en la nueva lista.
    const changeView = (next: View) => {
      setView(next);
      focusView.current = true;
    };
    const focusView = useRef(false);
    useEffect(() => {
      if (!focusView.current) return;
      focusView.current = false;
      const panel = calendarRef.current;
      (
        panel?.querySelector<HTMLElement>("[data-start]:not(:disabled)") ??
        panel?.querySelector<HTMLElement>("[data-choice]:not(:disabled)")
      )?.focus();
    }, [view]);

    // Sincroniza el texto con el valor (ISO) que llega por props.
    useEffect(() => {
      const date = parseISODate(value);
      if (date) {
        setInputValue(formatLocalDate(date, locale));
        setCurrentMonth(date);
      } else {
        setInputValue("");
      }
    }, [value, locale]);

    const isDateSelectable = (date: Date): boolean => {
      const iso = toISODate(date);
      if (minDate && iso < minDate) return false;
      if (maxDate && iso > maxDate) return false;
      return true;
    };

    const selectDate = (date: Date) => {
      onChange(toISODate(date));
      setInputValue(formatLocalDate(date, locale));
      setCurrentMonth(date);
      setNotice("");
      setIsOpen(false);
    };

    const handleSelectDay = (day: number) => {
      selectDate(
        new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day),
      );
    };

    /** Las flechas: un mes, un año o una página de años, según lo que se ve. */
    const move = (direction: 1 | -1) => {
      if (view === "years") {
        setFirstYear(firstYear + direction * YEARS);
        return;
      }
      const months = view === "months" ? 12 : 1;
      setCurrentMonth(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + direction * months,
          1,
        ),
      );
    };
    const openYears = () => {
      setFirstYear(currentMonth.getFullYear() - YEARS_BEFORE);
      changeView("years");
    };
    // Un año o un mes se puede elegir si alguno de sus días se puede elegir (ISO se compara como texto).
    const withinLimits = (iso: string) =>
      (!minDate || iso >= minDate.slice(0, iso.length)) &&
      (!maxDate || iso <= maxDate.slice(0, iso.length));
    const yearIso = (year: number) => String(year).padStart(4, "0");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setInputValue(val);
      setNotice("");
      if (!val.trim()) {
        // Borrar el texto borra la fecha: si no, el campo se ve vacío y la app guarda la anterior.
        if (value) onChange("");
        return;
      }
      const parsed = parseLocalDate(val, locale);
      if (parsed && isDateSelectable(parsed)) {
        onChange(toISODate(parsed));
        setCurrentMonth(parsed);
      }
    };

    const handleInputBlur = () => {
      const typed = inputValue.trim();
      const parsed = parseLocalDate(typed, locale);
      if (!typed || (parsed && isDateSelectable(parsed))) return;
      // No se tomó: vuelve a mostrar la fecha vigente y dice por qué.
      const limit = (iso?: string) => {
        const date = iso ? parseISODate(iso) : null;
        return date ? formatLocalDate(date, locale) : "";
      };
      const message = !parsed
        ? text.invalid
        : minDate && maxDate
          ? text.outOfRange
          : minDate
            ? text.belowMin
            : text.aboveMax;
      setNotice(
        formatMessage(message, {
          typed,
          min: limit(minDate),
          max: limit(maxDate),
        }),
      );
      setInputValue(limit(value));
    };

    // Celdas del calendario (null = hueco antes del día 1).
    const daysInMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + 1,
      0,
    ).getDate();
    const firstDay = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      1,
    ).getDay();
    const calendarDays: (number | null)[] = [
      ...Array<null>(firstDay).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    const monthLabel =
      view === "months"
        ? String(currentMonth.getFullYear())
        : formatMonthYear(currentMonth, locale);

    const selected = parseISODate(value);
    const today = new Date();
    const dayDate = (day: number) =>
      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const sameDay = (a: Date | null, b: Date) =>
      !!a &&
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate();

    const choiceClass = (isSel: boolean, isNow: boolean) =>
      classNames(
        styles.choice,
        isSel && styles.daySelected,
        !isSel && isNow && styles.dayToday,
      );

    return (
      <div
        className={classNames(
          styles.wrapper,
          { sm: styles.sizeSm, md: undefined, lg: styles.sizeLg }[
            normalizeSize(size)
          ],
          className,
        )}
        data-size={normalizeSize(size)}
        ref={containerRef}
      >
        {label && (
          <label htmlFor={field.inputId} className={styles.label}>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className={styles.inputWrapper} ref={fieldRef}>
          <div
            className={classNames(
              styles.inputContainer,
              error && styles.inputError,
              locked && styles.inputDisabled,
            )}
          >
            <input
              ref={mergeRefs(inputRef, ref)}
              {...field.controlProps}
              name={name}
              required={required}
              type="text"
              // En móvil se elige en el calendario: sin teclado virtual encima.
              inputMode={fullScreen ? "none" : "numeric"}
              autoComplete="off"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              // Abre y no alterna: el foco del mismo clic ya lo abrió, y alternar lo cerraba.
              onClick={() => !locked && setIsOpen(true)}
              onFocus={() => {
                if (skipOpenOnFocus.current) {
                  skipOpenOnFocus.current = false;
                  return;
                }
                if (!locked) setIsOpen(true);
              }}
              placeholder={placeholder ?? datePlaceholder(locale)}
              disabled={disabled}
              readOnly={readOnly}
              className={styles.input}
              role="combobox"
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              aria-controls={isOpen ? calendarId : undefined}
            />
            <IconButton
              icon={<CalendarIcon size="md" className={styles.icon} />}
              aria-label={text.openCalendar}
              onClick={() => !locked && setIsOpen(!isOpen)}
              disabled={locked}
              size="small"
              variant="secondary"
              quiet
            />
          </div>

          {isOpen && !locked && (
            <div
              ref={calendarRef}
              id={calendarId}
              className={classNames(
                styles.floatingCalendar,
                fullScreen && styles.fullScreen,
              )}
              role="dialog"
              aria-modal={fullScreen || undefined}
              aria-label={fullScreen && label ? label : text.calendar}
            >
              {fullScreen && (
                <div className={styles.sheetBar}>
                  <span className={styles.sheetTitle}>
                    {label || text.calendar}
                  </span>
                  <Button
                    type="button"
                    variant="text"
                    color="secondary"
                    size="small"
                    onClick={() => setIsOpen(false)}
                  >
                    {text.close}
                  </Button>
                </div>
              )}
              <div className={styles.header}>
                <IconButton
                  icon={
                    <ChevronIcon size="md" className={styles.navIconPrev} />
                  }
                  aria-label={
                    {
                      days: text.previousMonth,
                      months: text.previousYear,
                      years: text.previousYears,
                    }[view]
                  }
                  onClick={() => move(-1)}
                  size="small"
                  variant="secondary"
                  quiet
                />
                <h3 className={styles.monthTitle} aria-live="polite">
                  {view === "years" ? (
                    `${firstYear} – ${firstYear + YEARS - 1}`
                  ) : (
                    <Button
                      type="button"
                      variant="text"
                      color="secondary"
                      size="small"
                      disableElevation
                      className={styles.titleButton}
                      onClick={openYears}
                      aria-label={`${monthLabel}: ${text.chooseMonth}`}
                    >
                      {monthLabel}
                      <ChevronIcon size="sm" className={styles.titleIcon} />
                    </Button>
                  )}
                </h3>
                <IconButton
                  icon={
                    <ChevronIcon size="md" className={styles.navIconNext} />
                  }
                  aria-label={
                    {
                      days: text.nextMonth,
                      months: text.nextYear,
                      years: text.nextYears,
                    }[view]
                  }
                  onClick={() => move(1)}
                  size="small"
                  variant="secondary"
                  quiet
                />
              </div>

              {view === "years" && (
                <div className={styles.choiceGrid}>
                  {Array.from({ length: YEARS }, (_, i) => firstYear + i).map(
                    (year) => {
                      const isSel = selected?.getFullYear() === year;
                      const isNow = today.getFullYear() === year;
                      return (
                        <Button
                          key={year}
                          type="button"
                          variant="text"
                          color="secondary"
                          size="small"
                          disableElevation
                          disabled={!withinLimits(yearIso(year))}
                          aria-pressed={isSel}
                          aria-current={isNow ? "date" : undefined}
                          data-choice
                          data-start={
                            currentMonth.getFullYear() === year || undefined
                          }
                          className={choiceClass(isSel, isNow)}
                          onClick={() => {
                            setCurrentMonth(
                              new Date(year, currentMonth.getMonth(), 1),
                            );
                            changeView("months");
                          }}
                        >
                          {year}
                        </Button>
                      );
                    },
                  )}
                </div>
              )}

              {view === "months" && (
                <div className={styles.choiceGrid}>
                  {shortMonths(locale).map((month, index) => {
                    const year = currentMonth.getFullYear();
                    const isSel =
                      selected?.getFullYear() === year &&
                      selected.getMonth() === index;
                    const isNow =
                      today.getFullYear() === year &&
                      today.getMonth() === index;
                    return (
                      <Button
                        key={month}
                        type="button"
                        variant="text"
                        color="secondary"
                        size="small"
                        disableElevation
                        disabled={
                          !withinLimits(
                            `${yearIso(year)}-${String(index + 1).padStart(2, "0")}`,
                          )
                        }
                        aria-pressed={isSel}
                        aria-current={isNow ? "date" : undefined}
                        aria-label={formatMonthYear(
                          new Date(year, index, 1),
                          locale,
                        )}
                        data-choice
                        data-start={
                          currentMonth.getMonth() === index || undefined
                        }
                        className={choiceClass(isSel, isNow)}
                        onClick={() => {
                          setCurrentMonth(new Date(year, index, 1));
                          changeView("days");
                        }}
                      >
                        {month}
                      </Button>
                    );
                  })}
                </div>
              )}

              {view === "days" && (
                <>
                  <div className={styles.dayNames} aria-hidden="true">
                    {dayNames.map((day) => (
                      <div key={day} className={styles.dayName}>
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className={styles.calendarGrid}>
                    {calendarDays.map((day, index) => {
                      if (day === null) {
                        return (
                          <span
                            key={`vacio-${index}`}
                            className={classNames(
                              styles.dayButton,
                              styles.dayEmpty,
                            )}
                          />
                        );
                      }
                      const date = dayDate(day);
                      const isSel = sameDay(selected, date);
                      const isToday = sameDay(today, date);
                      const selectable = isDateSelectable(date);
                      return (
                        <Button
                          key={day}
                          type="button"
                          onClick={() => selectable && handleSelectDay(day)}
                          disabled={!selectable}
                          aria-pressed={isSel}
                          data-choice
                          data-start={isSel || undefined}
                          aria-current={isToday ? "date" : undefined}
                          aria-label={formatLocalDate(date, locale)}
                          variant="text"
                          color="secondary"
                          size="small"
                          disableElevation
                          className={classNames(
                            styles.dayButton,
                            isSel && styles.daySelected,
                            !isSel && isToday && styles.dayToday,
                            !isSel &&
                              !isToday &&
                              selectable &&
                              styles.daySelectable,
                            !selectable && styles.dayDisabled,
                          )}
                        >
                          {day}
                        </Button>
                      );
                    })}
                  </div>

                  <div className={styles.quickActions}>
                    <Button
                      type="button"
                      onClick={() => {
                        const now = new Date();
                        const hoy = new Date(
                          now.getFullYear(),
                          now.getMonth(),
                          now.getDate(),
                        );
                        if (isDateSelectable(hoy)) selectDate(hoy);
                        else setCurrentMonth(hoy);
                      }}
                      variant="outlined"
                      color="primary"
                      size="small"
                      className={styles.actionButton}
                    >
                      {text.today}
                    </Button>
                    <Button
                      type="button"
                      onClick={() => {
                        onChange("");
                        setInputValue("");
                        setNotice("");
                        setIsOpen(false);
                      }}
                      variant="outlined"
                      color="secondary"
                      size="small"
                      className={styles.actionButton}
                    >
                      {text.clear}
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {hint && !error && !warning && (
          <p id={field.hintId} className={styles.hint}>
            {hint}
          </p>
        )}

        {warning && (
          <p id={field.warningId} className={styles.warning} role="status">
            {warning}
          </p>
        )}

        {error && (
          <div id={field.errorId} className={styles.errorRow} role="alert">
            <ErrorIcon size="sm" className={styles.errorIcon} />
            <p className={styles.errorText}>{error}</p>
          </div>
        )}
      </div>
    );
  },
);

DateInput.displayName = "DateInput";

export default DateInput;
