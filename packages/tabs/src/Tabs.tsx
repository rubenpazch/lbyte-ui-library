import React, { useEffect, useId, useRef, useState } from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import styles from "./Tabs.module.css";

const classNames = (...classes: Array<string | false | undefined>) =>
  classes.filter(Boolean).join(" ");

/** Una pestaña de `Tabs`. */
export interface Tab {
  id: string;
  label: string;
  /** Icono antes del texto. */
  icon?: React.ReactNode;
  /** Contenido de la pestaña; o usa `renderContent` en `Tabs`. */
  content?: React.ReactNode;
  disabled?: boolean;
  /** Contador o texto corto junto al nombre. */
  badge?: string | number; // Badge to show count or notification
}

export type TabOrientation = "horizontal" | "vertical";

export interface TabsProps {
  /** Pestañas `{ id, label, icon?, content?, disabled?, badge? }`, en orden. */
  tabs: Tab[];
  /** `id` de la pestaña activa al inicio (modo no controlado). Por defecto, la primera. */
  defaultTab?: string;
  /**
   * Pestaña activa (modo controlado). Úsalo cuando la pestaña vive en la URL o en el estado de la
   * app: el componente no la cambia solo, avisa con `onChange`. Sin `value` funciona como antes.
   */
  value?: string;
  /** Recibe el `id` de la pestaña elegida. */
  onChange?: (tabId: string) => void;
  /** Se llama al abrir una pestaña; sirve para cargar sus datos. */
  onLoad?: (tabId: string) => void | Promise<void>;
  /** Muestra que el contenido de la pestaña activa está cargando. */
  loading?: boolean;
  /** Lo que se ve mientras carga, en vez del indicador de la librería. */
  loadingComponent?: React.ReactNode;
  /** Dibuja el contenido de la pestaña, en vez de `content` en cada una. */
  renderContent?: (tabId: string) => React.ReactNode;
  /** Llama a `onLoad` solo la primera vez que se abre cada pestaña. */
  lazy?: boolean;
  /** `horizontal` (por defecto) o `vertical` (a la izquierda). */
  orientation?: TabOrientation;
  className?: string;
  /** Nombre accesible del grupo de pestañas (por defecto "Pestañas"). */
  ariaLabel?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["tabs"]>;
}

/**
 * Pestañas accesibles (tablist, flechas del teclado) para dividir una vista en secciones.
 * Horizontales o verticales, con icono y contador por pestaña. Pueden cargar el contenido
 * al visitarlas (`onLoad`, `lazy`).
 */
const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab,
  value,
  onChange,
  onLoad,
  loading = false,
  loadingComponent,
  renderContent,
  lazy = false,
  orientation = "horizontal",
  className,
  ariaLabel,
  labels,
}) => {
  const t = useUiMessages("tabs", labels, { label: ariaLabel });
  const baseId = useId();
  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [internalTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);
  const controlled = value !== undefined;
  const activeTab = controlled ? value : internalTab;
  const [visitedTabs, setVisitedTabs] = useState<Set<string>>(
    new Set([defaultTab || tabs[0]?.id]),
  );

  const handleTabChange = (tabId: string) => {
    const tab = tabs.find((t) => t.id === tabId);
    if (tab?.disabled) return;

    const isFirstVisit = lazy && !visitedTabs.has(tabId);

    if (!controlled) setActiveTab(tabId);

    // Track visited tabs for lazy loading
    if (isFirstVisit) {
      setVisitedTabs((prev) => new Set([...prev, tabId]));
    }

    onChange?.(tabId);

    // Call onLoad immediately if this is a new tab in lazy mode or always in non-lazy mode
    if (onLoad) {
      if (lazy) {
        if (isFirstVisit) {
          onLoad(tabId);
        }
      } else {
        onLoad(tabId);
      }
    }
  };

  // Call onLoad on initial mount for the default tab
  useEffect(() => {
    if (!onLoad) return;

    // Only call on mount for the default/active tab
    if (lazy) {
      // In lazy mode, load the first tab only once
      if (visitedTabs.size === 1 && visitedTabs.has(activeTab)) {
        onLoad(activeTab);
      }
    } else {
      // In non-lazy mode, always load on mount
      onLoad(activeTab);
    }
  }, []); // Empty deps - only run on mount

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)?.content;

  // Determine what content to show
  const getContent = () => {
    if (loading && loadingComponent) {
      return loadingComponent;
    }
    if (loading) {
      return (
        <div className={styles.loadingWrapper}>
          <div className={styles.spinner}></div>
        </div>
      );
    }
    if (renderContent) {
      return renderContent(activeTab);
    }
    return activeTabContent;
  };

  const isVertical = orientation === "vertical";

  // Teclado del patrón tablist: flechas, Inicio y Fin; salta las pestañas deshabilitadas.
  const handleKeyDown = (event: React.KeyboardEvent, currentId: string) => {
    const enabled = tabs.filter((t) => !t.disabled);
    const i = enabled.findIndex((t) => t.id === currentId);
    const next = isVertical ? "ArrowDown" : "ArrowRight";
    const prev = isVertical ? "ArrowUp" : "ArrowLeft";
    let target: Tab | undefined;
    if (event.key === next) target = enabled[(i + 1) % enabled.length];
    else if (event.key === prev)
      target = enabled[(i - 1 + enabled.length) % enabled.length];
    else if (event.key === "Home") target = enabled[0];
    else if (event.key === "End") target = enabled[enabled.length - 1];
    if (!target) return;
    event.preventDefault();
    handleTabChange(target.id);
    tabRefs.current[target.id]?.focus();
  };

  return (
    <div
      className={classNames(
        styles.root,
        isVertical && styles.rootVertical,
        className,
      )}
    >
      {/* Tab Navigation */}
      <div
        className={classNames(
          styles.navContainer,
          isVertical
            ? styles.navContainerVertical
            : styles.navContainerHorizontal,
        )}
      >
        <div
          role="tablist"
          aria-label={t.label}
          aria-orientation={isVertical ? "vertical" : "horizontal"}
          className={classNames(
            styles.nav,
            isVertical ? styles.navVertical : styles.navHorizontal,
          )}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const isDisabled = tab.disabled;

            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                id={tabId(tab.id)}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => handleTabChange(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, tab.id)}
                disabled={isDisabled}
                className={classNames(
                  styles.tabButton,
                  isVertical
                    ? styles.tabButtonVertical
                    : styles.tabButtonHorizontal,
                  isVertical
                    ? isActive
                      ? styles.tabActiveVertical
                      : styles.tabInactiveVertical
                    : isActive
                      ? styles.tabActiveHorizontal
                      : styles.tabInactiveHorizontal,
                  isDisabled ? styles.tabDisabled : styles.tabEnabled,
                )}
              >
                {tab.icon && <span className={styles.icon}>{tab.icon}</span>}
                <span
                  className={classNames(
                    styles.label,
                    isVertical && styles.labelVertical,
                  )}
                >
                  {tab.label}
                </span>
                {tab.badge !== undefined && tab.badge !== null && (
                  <span className={styles.badge}>{tab.badge}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId(activeTab)}
        tabIndex={0}
        className={classNames(
          styles.content,
          isVertical ? styles.contentVertical : styles.contentHorizontal,
        )}
      >
        {getContent()}
      </div>
    </div>
  );
};

export default Tabs;
