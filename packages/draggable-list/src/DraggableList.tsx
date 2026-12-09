import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { DragHandleIcon } from "@rubenpazch/icons";
import {
  formatMessage,
  useUiMessages,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./DraggableList.module.css";

interface DraggableItemProps {
  id: string | number;
  children: React.ReactNode;
  className?: string;
  variant: "default" | "outline" | "subtle";
  size: "sm" | "md" | "lg";
  /** Con asa: solo ella mueve el elemento; su nombre accesible */
  handleLabel?: string;
}

const DraggableItem: React.FC<DraggableItemProps> = ({
  id,
  children,
  className = "",
  variant,
  size,
  handleLabel,
}) => {
  const toPascal = (value: string) =>
    value.charAt(0).toUpperCase() + value.slice(1);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: id.toString(),
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: handleLabel ? undefined : "grab",
  };
  // Con asa, el resto del elemento queda libre para sus campos y botones
  const dragProps = handleLabel ? {} : { ...attributes, ...listeners };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...dragProps}
      data-testid={`draggable-item-${id}`}
      className={[
        styles.item,
        styles[
          `itemVariant${variant.charAt(0).toUpperCase()}${variant.slice(1)}`
        ],
        styles[`itemSize${toPascal(size)}`],
        className,
        isDragging && styles.itemDragging,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {handleLabel && (
        <button
          type="button"
          className={styles.handle}
          {...attributes}
          {...listeners}
          aria-label={handleLabel}
          title={handleLabel}
          data-testid={`draggable-handle-${id}`}
        >
          <DragHandleIcon size="sm" />
        </button>
      )}
      {handleLabel ? (
        <div className={styles.content}>{children}</div>
      ) : (
        children
      )}
    </div>
  );
};

export interface DraggableListProps<T> {
  /** Elementos en el orden actual (controlado). */
  items: T[];
  /** Recibe la lista ya reordenada al soltar un elemento en otra posición. */
  onReorder: (newItems: T[]) => void;
  /** Id único y estable de cada elemento (no uses el índice). */
  getItemId: (item: T) => string | number;
  /** Contenido de cada elemento; la lista pone el marco y el arrastre. */
  renderItem: (item: T) => React.ReactNode;
  className?: string;
  /** Clase extra para el marco de cada elemento. */
  itemClassName?: string;
  /** Marco de cada elemento: default (con sombra), outline (solo borde) o subtle (fondo gris). */
  variant?: "default" | "outline" | "subtle";
  /** Relleno y tamaño de letra de cada elemento: sm, md (por defecto) o lg. */
  size?: "sm" | "md" | "lg";
  /** Espacio entre elementos: sm, md (por defecto) o lg. */
  gap?: "sm" | "md" | "lg";
  /**
   * Asa para arrastrar al inicio de cada elemento: solo ella lo mueve (con el ratón, o con
   * Espacio y las flechas). Úsala cuando los elementos tienen campos o botones.
   */
  handle?: boolean;
  /** Con `handle`: el nombre de cada elemento, para el de su asa ("Mover «Visita a Pisac»"). */
  getItemLabel?: (item: T) => string;
  /** Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`). */
  labels?: Partial<UiMessages["draggableList"]>;
}

/**
 * Lista vertical que se reordena arrastrando (ratón, toque o teclado). Es controlada: muestra
 * `items` y entrega el nuevo orden en `onReorder`. Con `handle`, solo el asa mueve cada elemento.
 */
function DraggableList<T>({
  items,
  onReorder,
  getItemId,
  renderItem,
  className = "",
  itemClassName = "",
  variant = "default",
  size = "md",
  gap = "md",
  handle = false,
  getItemLabel,
  labels,
}: DraggableListProps<T>) {
  const t = useUiMessages("draggableList", labels);
  const handleLabel = (item: T) => {
    if (!handle) return undefined;
    const label = getItemLabel?.(item);
    return label ? formatMessage(t.handleNamed, { label }) : t.handle;
  };
  const classNames = (...classes: Array<string | undefined | false>) =>
    classes.filter(Boolean).join(" ");

  const toPascal = (value: string) =>
    value.charAt(0).toUpperCase() + value.slice(1);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px movement required to start drag
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex(
        (item) => getItemId(item).toString() === active.id,
      );
      const newIndex = items.findIndex(
        (item) => getItemId(item).toString() === over.id,
      );

      const newItems = arrayMove(items, oldIndex, newIndex);
      onReorder(newItems);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((item) => getItemId(item).toString())}
        strategy={verticalListSortingStrategy}
      >
        <div
          className={classNames(
            styles.list,
            styles[`listGap${toPascal(gap)}`],
            className,
          )}
          data-testid="draggable-list"
        >
          {items.map((item) => (
            <DraggableItem
              key={getItemId(item)}
              id={getItemId(item)}
              className={itemClassName}
              variant={variant}
              size={size}
              handleLabel={handleLabel(item)}
            >
              {renderItem(item)}
            </DraggableItem>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default DraggableList;
