import React from "react";
import {
  toLegacySize,
  uiMessagesEs,
  useUiMessages,
  useUiLocale,
} from "@rubenpazch/shared";
import PaginationItem from "./PaginationItem";
import styles from "./Pagination.module.css";

export type PaginationShape = "rounded" | "circular";
/** Tamaño: sm, md, lg (estándar) o small, medium, large. */
export type PaginationSize = "small" | "medium" | "large" | "sm" | "md" | "lg";
export type PaginationVariant = "text" | "outlined";

/** Textos de `Pagination`. */
export interface PaginationLabels {
  /** Nombre del `<nav>` (si no se pasa `aria-label`). */
  label: string;
  /** Botones (lectores de pantalla); `page` lleva `{page}`. */
  first: string;
  last: string;
  next: string;
  previous: string;
  page: string;
  /** Con `pageSize`: `{from}`, `{to}` y `{total}`. */
  summaryRange: string;
  /** Sin `pageSize`: `{total}`. */
  summaryTotal: string;
  /** Indicador del celular con `compactOnMobile`: `{page}` y `{count}`. */
  mobilePage: string;
}

/** Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos. */
export const DEFAULT_PAGINATION_LABELS: PaginationLabels =
  uiMessagesEs.pagination;

const interpolate = (
  template: string,
  values: Record<string, string | number>,
) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));

export interface PaginationProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "onChange"
> {
  /** Total number of pages */
  count?: number;
  /** The current page (1-based) */
  page?: number;
  /** Default page if uncontrolled */
  defaultPage?: number;
  /** Al cambiar de página (recibe solo el número). Preferido sobre onChange. */
  onPageChange?: (page: number) => void;
  /** Al cambiar de página, estilo MUI: (evento, página). Se mantiene por compatibilidad. */
  onChange?: (event: React.ChangeEvent<unknown>, page: number) => void;
  /** Nombre accesible de la navegación (por defecto "Paginación"). */
  "aria-label"?: string;
  /** If true, the component is disabled */
  disabled?: boolean;
  /** If true, hide the next-page button */
  hideNextButton?: boolean;
  /** If true, hide the previous-page button */
  hidePrevButton?: boolean;
  /** If true, show the first-page button */
  showFirstButton?: boolean;
  /** If true, show the last-page button */
  showLastButton?: boolean;
  /** Number of always visible pages at the beginning and end */
  boundaryCount?: number;
  /** Number of always visible pages before and after the current page */
  siblingCount?: number;
  /** The shape of the pagination items */
  shape?: PaginationShape;
  /** The size of the pagination component */
  size?: PaginationSize;
  /** The variant to use */
  variant?: PaginationVariant;
  /** Custom render function for items */
  renderItem?: (item: PaginationItemType) => React.ReactNode;
  /**
   * Total de registros. Muestra un resumen junto a la paginación:
   * "Mostrando 1–50 de 230" si se indica `pageSize`, o "230 en total".
   */
  totalCount?: number;
  /** Registros por página, para calcular el rango del resumen. */
  pageSize?: number;
  /**
   * En pantallas angostas (< 640 px) oculta los números y muestra solo
   * anterior/siguiente con el indicador "3 / 10".
   */
  compactOnMobile?: boolean;
  /** No muestra nada cuando hay una sola página (o ninguna). */
  hideWhenSinglePage?: boolean;
  /** Textos de la interfaz; por defecto en español. */
  labels?: Partial<PaginationLabels>;
}

/** Datos de un botón de la paginación. */
export interface PaginationItemType {
  /** Página a la que lleva. */
  page: number;
  /** Qué botón es: un número (`page`), un salto o los puntos suspensivos. */
  type:
    | "page"
    | "first"
    | "last"
    | "next"
    | "previous"
    | "start-ellipsis"
    | "end-ellipsis";
  /** Es la página actual. */
  selected: boolean;
  disabled: boolean;
  /** Al hacer clic. */
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const classNames = (...classes: (string | undefined)[]) =>
  classes.filter(Boolean).join(" ");

// Utility to generate pagination items
const usePagination = (props: {
  count: number;
  page: number;
  boundaryCount: number;
  siblingCount: number;
  showFirstButton: boolean;
  showLastButton: boolean;
  hideNextButton: boolean;
  hidePrevButton: boolean;
}): PaginationItemType[] => {
  const {
    count,
    page,
    boundaryCount,
    siblingCount,
    showFirstButton,
    showLastButton,
    hideNextButton,
    hidePrevButton,
  } = props;

  const items: PaginationItemType[] = [];

  // Helper to create item
  const createItem = (
    pageNum: number,
    type: PaginationItemType["type"],
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void,
  ): PaginationItemType => ({
    page: pageNum,
    type,
    selected: pageNum === page,
    disabled:
      type === "next" ? page >= count : type === "previous" ? page <= 1 : false,
    onClick,
  });

  // First button
  if (showFirstButton) {
    items.push(createItem(1, "first", () => {}));
  }

  // Previous button
  if (!hidePrevButton) {
    items.push(createItem(Math.max(1, page - 1), "previous", () => {}));
  }

  // Start pages
  const startPages: number[] = [];
  for (let i = 1; i <= Math.min(boundaryCount, count); i++) {
    startPages.push(i);
  }

  // End pages
  const endPages: number[] = [];
  for (
    let i = Math.max(count - boundaryCount + 1, boundaryCount + 1);
    i <= count;
    i++
  ) {
    endPages.push(i);
  }

  // Sibling pages
  const siblingStart = Math.max(
    Math.min(page - siblingCount, count - boundaryCount - siblingCount * 2 - 1),
    boundaryCount + 2,
  );

  const siblingEnd = Math.min(
    Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
    count - boundaryCount - 1,
  );

  // Build item list
  const itemList = [
    ...startPages,
    ...(siblingStart > boundaryCount + 2
      ? ["start-ellipsis"]
      : boundaryCount + 1 < count - boundaryCount
        ? [boundaryCount + 1]
        : []),
    ...Array.from(
      { length: siblingEnd - siblingStart + 1 },
      (_, i) => siblingStart + i,
    ).filter((p) => p > boundaryCount && p < count - boundaryCount + 1),
    ...(siblingEnd < count - boundaryCount - 1
      ? ["end-ellipsis"]
      : count - boundaryCount > boundaryCount
        ? [count - boundaryCount]
        : []),
    ...endPages,
  ];

  // Convert to items
  itemList.forEach((item) => {
    if (item === "start-ellipsis" || item === "end-ellipsis") {
      items.push({
        page: 0,
        type: item,
        selected: false,
        disabled: true,
        onClick: () => {},
      });
    } else if (typeof item === "number") {
      items.push(createItem(item, "page", () => {}));
    }
  });

  // Next button
  if (!hideNextButton) {
    items.push(createItem(Math.min(count, page + 1), "next", () => {}));
  }

  // Last button
  if (showLastButton) {
    items.push(createItem(count, "last", () => {}));
  }

  return items;
};

/**
 * Navegación entre páginas de una lista o tabla: anterior/siguiente, números con "…" y,
 * opcionalmente, primera/última. Controlada (`page` + `onPageChange`) o no (`defaultPage`).
 */
const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  (
    {
      count = 1,
      page: controlledPage,
      defaultPage = 1,
      onChange,
      onPageChange,
      "aria-label": ariaLabelProp,
      disabled = false,
      hideNextButton = false,
      hidePrevButton = false,
      showFirstButton = false,
      showLastButton = false,
      boundaryCount = 1,
      siblingCount = 1,
      shape = "rounded",
      size: sizeProp = "medium",
      variant = "text",
      renderItem,
      className,
      totalCount,
      pageSize,
      compactOnMobile = false,
      hideWhenSinglePage = false,
      labels: labelsProp,
      ...props
    },
    ref,
  ) => {
    const size = toLegacySize(sizeProp);
    const [page, setPage] = React.useState(defaultPage);
    const currentPage = controlledPage ?? page;

    const handleClick = (
      event: React.MouseEvent<HTMLButtonElement>,
      value: number,
    ) => {
      if (!controlledPage) {
        setPage(value);
      }
      if (onChange) {
        onChange(event as any, value);
      }
      onPageChange?.(value);
    };

    const items = usePagination({
      count,
      page: currentPage,
      boundaryCount,
      siblingCount,
      showFirstButton,
      showLastButton,
      hideNextButton,
      hidePrevButton,
    });

    const labels = useUiMessages("pagination", labelsProp);
    const { intlLocale } = useUiLocale();
    const ariaLabel = ariaLabelProp ?? labels.label;
    const classes = classNames(
      styles.root,
      compactOnMobile ? styles.compactOnMobile : undefined,
      className,
    );

    if (hideWhenSinglePage && count <= 1) return null;

    let summary: string | undefined;
    if (totalCount !== undefined) {
      if (pageSize && pageSize > 0) {
        const from = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
        const to = Math.min(currentPage * pageSize, totalCount);
        summary = interpolate(labels.summaryRange, {
          from: from.toLocaleString(intlLocale),
          to: to.toLocaleString(intlLocale),
          total: totalCount.toLocaleString(intlLocale),
        });
      } else {
        summary = interpolate(labels.summaryTotal, {
          total: totalCount.toLocaleString(intlLocale),
        });
      }
    }

    const isNumbered = (type: PaginationItemType["type"]) =>
      type === "page" || type === "start-ellipsis" || type === "end-ellipsis";
    const mobileIndicator = compactOnMobile ? (
      <li className={styles.mobilePage} aria-hidden="true">
        {interpolate(labels.mobilePage, { page: currentPage, count })}
      </li>
    ) : null;

    return (
      <nav ref={ref} className={classes} aria-label={ariaLabel} {...props}>
        {summary && (
          <p className={styles.summary} aria-live="polite">
            {summary}
          </p>
        )}
        <ul className={styles.ul}>
          {items.map((item, index) => {
            const isDisabled = disabled || item.disabled;

            const itemClass = isNumbered(item.type)
              ? styles.numbered
              : undefined;
            const after = item.type === "previous" ? mobileIndicator : null;

            if (renderItem) {
              return (
                <React.Fragment key={index}>
                  <li className={itemClass}>
                    {renderItem({
                      ...item,
                      disabled: isDisabled,
                      onClick: (e) => {
                        if (!isDisabled && item.type === "page") {
                          handleClick(e, item.page);
                        } else if (!isDisabled && item.type === "next") {
                          handleClick(e, Math.min(count, currentPage + 1));
                        } else if (!isDisabled && item.type === "previous") {
                          handleClick(e, Math.max(1, currentPage - 1));
                        } else if (!isDisabled && item.type === "first") {
                          handleClick(e, 1);
                        } else if (!isDisabled && item.type === "last") {
                          handleClick(e, count);
                        }
                      },
                    })}
                  </li>
                  {after}
                </React.Fragment>
              );
            }

            return (
              <React.Fragment key={index}>
                <li className={itemClass}>
                  <PaginationItem
                    {...item}
                    labels={labelsProp}
                    disabled={isDisabled}
                    shape={shape}
                    size={size}
                    variant={variant}
                    onClick={(e) => {
                      if (!isDisabled && item.type === "page") {
                        handleClick(e, item.page);
                      } else if (!isDisabled && item.type === "next") {
                        handleClick(e, Math.min(count, currentPage + 1));
                      } else if (!isDisabled && item.type === "previous") {
                        handleClick(e, Math.max(1, currentPage - 1));
                      } else if (!isDisabled && item.type === "first") {
                        handleClick(e, 1);
                      } else if (!isDisabled && item.type === "last") {
                        handleClick(e, count);
                      }
                    }}
                  />
                </li>
                {after}
              </React.Fragment>
            );
          })}
        </ul>
      </nav>
    );
  },
);

Pagination.displayName = "Pagination";

export default Pagination;
