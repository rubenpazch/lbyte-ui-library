import React, { useLayoutEffect, useRef } from "react";
import {
  mergeRefs,
  normalizeSize,
  useFieldIds,
  type SizeProp,
} from "@rubenpazch/shared";
import type { FieldProps } from "@rubenpazch/shared";
import styles from "./Textarea.module.css";

export interface TextareaProps
  extends
    FieldProps,
    Omit<
      React.TextareaHTMLAttributes<HTMLTextAreaElement>,
      | "onChange"
      | "value"
      | "id"
      | "name"
      | "required"
      | "disabled"
      | "className"
    > {
  /** Texto actual. */
  value: string;
  /** Recibe el texto nuevo. */
  onChange: (value: string) => void;
  /** Filas visibles al inicio (por defecto 4). */
  rows?: number;
  /**
   * Crece con el contenido para que el texto se lea siempre completo, sin barra de
   * desplazamiento (por defecto). `false` vuelve al área nativa de alto fijo.
   */
  autoResize?: boolean;
  /**
   * Tope de filas al crecer: pasado el tope aparece la barra de desplazamiento. Sin
   * valor (por defecto) no hay tope.
   */
  maxRows?: number;
  /** Muestra el contador "120/500" cuando hay maxLength. */
  showCount?: boolean;
  /**
   * Tamaño del texto y del relleno: `sm` (paneles compactos), `md` (por defecto) o `lg`, como
   * los demás campos. La etiqueta no cambia.
   */
  size?: SizeProp;
}

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/** Área de texto con etiqueta, ayuda, error, contador y crecimiento automático. */
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      hint,
      error,
      warning,
      required = false,
      disabled = false,
      id,
      name,
      className,
      value,
      onChange,
      rows = 4,
      autoResize = true,
      maxRows,
      showCount = true,
      maxLength,
      size,
      ...rest
    },
    ref,
  ) {
    const field = useFieldIds({
      id,
      name,
      required,
      error,
      warning: !error ? warning : undefined,
      hint,
    });
    const inner = useRef<HTMLTextAreaElement>(null);

    useLayoutEffect(() => {
      const el = inner.current;
      if (!autoResize || !el) return;
      const ajustar = () => {
        el.style.height = "auto";
        // scrollHeight no cuenta el borde; con box-sizing: border-box hay que sumarlo.
        const borde = el.offsetHeight - el.clientHeight;
        let alto = el.scrollHeight + borde;
        if (maxRows) {
          const estilo = getComputedStyle(el);
          const linea = parseFloat(estilo.lineHeight) || 20;
          const relleno =
            (parseFloat(estilo.paddingTop) || 0) +
            (parseFloat(estilo.paddingBottom) || 0);
          alto = Math.min(alto, linea * maxRows + relleno + borde);
        }
        el.style.height = `${alto}px`;
      };
      ajustar();
      // Al cambiar el ancho (girar el celular, abrir el menú) cambian las líneas.
      if (typeof ResizeObserver === "undefined") return;
      let ancho = el.clientWidth;
      const observador = new ResizeObserver(() => {
        if (el.clientWidth === ancho) return;
        ancho = el.clientWidth;
        ajustar();
      });
      observador.observe(el);
      return () => observador.disconnect();
    }, [value, autoResize, maxRows]);

    const near = maxLength ? value.length / maxLength > 0.9 : false;

    return (
      <div
        className={cx(
          styles.field,
          { sm: styles.sizeSm, md: undefined, lg: styles.sizeLg }[
            normalizeSize(size)
          ],
          className,
        )}
        data-size={normalizeSize(size)}
      >
        {label && (
          <label htmlFor={field.inputId} className={styles.label}>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                {" "}
                *
              </span>
            )}
          </label>
        )}
        <textarea
          ref={mergeRefs(inner, ref)}
          {...rest}
          {...field.controlProps}
          name={name}
          required={required}
          disabled={disabled}
          rows={rows}
          maxLength={maxLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cx(
            styles.textarea,
            error && styles.invalid,
            autoResize && (maxRows ? styles.autoResize : styles.autoResizeFull),
          )}
        />
        <div className={styles.footer}>
          <div className={styles.messages}>
            {error && (
              <p id={field.errorId} className={styles.error} role="alert">
                {error}
              </p>
            )}
            {!error && warning && (
              <p id={field.warningId} className={styles.warning}>
                {warning}
              </p>
            )}
            {hint && (
              <p id={field.hintId} className={styles.hint}>
                {hint}
              </p>
            )}
          </div>
          {showCount && maxLength && (
            <span
              className={cx(styles.count, near && styles.countNear)}
              aria-live="polite"
            >
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
