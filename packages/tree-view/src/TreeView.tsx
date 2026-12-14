import React, { useId, useState } from "react";
import IconButton from "@rubenpazch/icon-button";
import {
  formatMessage,
  useUiMessages,
  type UiMessages,
} from "@rubenpazch/shared";
import styles from "./TreeView.module.css";

/** Un nodo del árbol: su nombre, un icono, una nota tras el nombre (un conteo) y sus acciones. */
export interface TreeNode {
  /** Identificador único en todo el árbol. */
  id: string;
  /** Nombre que se ve y que nombra al botón de abrir o cerrar. */
  label: string;
  /** Icono decorativo antes del nombre. */
  icon?: React.ReactNode;
  /** Nota tras el nombre, más tenue (p. ej. «3 distritos»). */
  meta?: React.ReactNode;
  /** Acciones del nodo (IconButton): aparecen al pasar el mouse o al enfocar; siempre en pantallas táctiles. */
  actions?: React.ReactNode;
  /** Hijos del nodo. */
  children?: TreeNode[];
}

export interface TreeViewProps {
  /** Nodos de primer nivel. */
  nodes: TreeNode[];
  /** Nombre accesible del árbol. */
  label: string;
  /** Ids de los nodos que empiezan cerrados; todos los demás, también los que se agreguen después, empiezan abiertos. */
  defaultClosed?: string[];
  /** Clase extra para márgenes o posición. */
  className?: string;
  /**
   * Textos de la interfaz (`expand`, `collapse`, con `{label}`). Por defecto, los del idioma
   * activo (`UiLocaleProvider`).
   */
  labels?: Partial<UiMessages["treeView"]>;
}

/** La flecha del nodo: a la derecha cerrado, abajo abierto (gira con CSS). */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={[styles.chevron, open && styles.chevronOpen]
        .filter(Boolean)
        .join(" ")}
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}

/**
 * Árbol como un explorador de archivos: cada nodo abre y cierra a sus hijos, con líneas guía en la
 * sangría. Listas anidadas con botones de abrir y cerrar (`aria-expanded`): Tab recorre esos
 * botones y las acciones de cada nodo.
 */
export default function TreeView({
  nodes,
  label,
  defaultClosed,
  className,
  labels,
}: TreeViewProps) {
  const text = useUiMessages("treeView", labels);
  const prefix = useId();
  const [closed, setClosed] = useState<Set<string>>(
    () => new Set(defaultClosed),
  );
  const toggle = (id: string) =>
    setClosed((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const branch = (node: TreeNode): React.ReactNode => {
    const children = node.children ?? [];
    const open = !closed.has(node.id);
    const groupId = `${prefix}-${node.id}`;
    return (
      <li key={node.id} className={styles.item}>
        <div className={styles.row}>
          {children.length > 0 ? (
            <IconButton
              size="sm"
              quiet
              icon={<Chevron open={open} />}
              aria-expanded={open}
              aria-controls={groupId}
              aria-label={formatMessage(open ? text.collapse : text.expand, {
                label: node.label,
              })}
              onClick={() => toggle(node.id)}
            />
          ) : (
            <span aria-hidden="true" className={styles.spacer} />
          )}
          {node.icon && (
            <span aria-hidden="true" className={styles.icon}>
              {node.icon}
            </span>
          )}
          <span className={styles.label}>{node.label}</span>
          {node.meta && <span className={styles.meta}>{node.meta}</span>}
          {node.actions && (
            <span className={styles.actions}>{node.actions}</span>
          )}
        </div>
        {children.length > 0 && open && (
          <ul id={groupId} className={styles.group}>
            {children.map(branch)}
          </ul>
        )}
      </li>
    );
  };

  return (
    <ul
      aria-label={label}
      className={[styles.tree, className].filter(Boolean).join(" ")}
    >
      {nodes.map(branch)}
    </ul>
  );
}
