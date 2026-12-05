import React, { useState } from "react";
import {
  formatMessage,
  useUiMessages,
  type UiMessages,
} from "@rubenpazch/shared";
import Button from "@rubenpazch/button";
import Chip from "@rubenpazch/chip";
import Drawer from "@rubenpazch/drawer";
import { FilterIcon } from "@rubenpazch/icons";
import styles from "./Filters.module.css";

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/** Un filtro aplicado, como se muestra en la vista. */
export interface AppliedFilter {
  /** Identificador estable (la clave del filtro). */
  id: string;
  /** Qué filtra, en palabras: "Estado: Activo". */
  label: string;
  /** Quita solo este filtro. */
  onRemove: () => void;
}

export interface FiltersProps {
  /** Filtros aplicados: la vista solo muestra estos, como chips que se quitan uno por uno. */
  applied: AppliedFilter[];
  /** Quita todos los filtros (botón en la vista y en el cajón). */
  onClearAll: () => void;
  /** Los campos de los filtros (Select, DateInput…). Se muestran en el cajón de la derecha. */
  children: React.ReactNode;
  /**
   * Controles que van antes del botón "Filtros" en la misma fila (búsqueda, agrupar).
   * Lo que se escribe a cada rato queda a la vista; los filtros, en el cajón.
   */
  leading?: React.ReactNode;
  /** Controles al final de la misma fila, a la derecha (densidad de la tabla, exportar). */
  trailing?: React.ReactNode;
  /** Cajón abierto (controlado, p. ej. desde la URL). */
  open?: boolean;
  /** Abierto al inicio (no controlado). */
  defaultOpen?: boolean;
  /** Al abrir o cerrar el cajón. */
  onOpenChange?: (open: boolean) => void;
  /** Título del cajón (por defecto "Filtros"). */
  title?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`):
   * `open`, `openCount`, `title`, `applied`, `remove`, `clearAll` y `done`.
   */
  labels?: Partial<UiMessages["filters"]>;
  /** Clase extra para márgenes o posición. */
  className?: string;
}

/**
 * Filtros de una lista: los campos van en un cajón que se abre desde la derecha y la vista
 * solo muestra los filtros aplicados (chips que se quitan uno por uno) y "Quitar todos".
 */
export default function Filters({
  applied,
  onClearAll,
  children,
  leading,
  trailing,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title,
  labels,
  className,
}: FiltersProps) {
  const text = useUiMessages("filters", labels);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : internalOpen;
  const setOpen = (next: boolean) => {
    if (!controlled) setInternalOpen(next);
    onOpenChange?.(next);
  };
  const count = applied.length;

  return (
    <div className={cx(styles.filters, className)}>
      <div className={styles.controls}>
        {leading}
        <Button
          variant="outlined"
          startIcon={<FilterIcon />}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          {count ? formatMessage(text.openCount, { count }) : text.open}
        </Button>
        {trailing && <div className={styles.trailing}>{trailing}</div>}
      </div>
      {count > 0 && (
        <div className={styles.applied} role="group" aria-label={text.applied}>
          {applied.map((filter) => (
            <Chip
              key={filter.id}
              label={filter.label}
              color="primary"
              variant="outlined"
              size="sm"
              onDelete={filter.onRemove}
              labels={{
                delete: formatMessage(text.remove, { label: filter.label }),
              }}
            />
          ))}
          <Button variant="text" size="sm" onClick={onClearAll}>
            {text.clearAll}
          </Button>
        </div>
      )}
      <Drawer
        isOpen={open}
        onClose={() => setOpen(false)}
        position="right"
        size="md"
        title={title ?? text.title}
        footer={
          <div className={styles.footer}>
            <Button variant="text" disabled={!count} onClick={onClearAll}>
              {text.clearAll}
            </Button>
            <Button variant="contained" onClick={() => setOpen(false)}>
              {text.done}
            </Button>
          </div>
        }
      >
        <div className={styles.fields}>{children}</div>
      </Drawer>
    </div>
  );
}
