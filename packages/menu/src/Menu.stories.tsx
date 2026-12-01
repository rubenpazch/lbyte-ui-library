import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Menu from "./Menu";

const meta: Meta<typeof Menu> = {
  title: "Acciones/Menu",
  component: Menu,
  tags: ["autodocs"],
};
export default meta;

export const Ejemplo: StoryObj<typeof Menu> = {
  render: () => (
    <>
      <div style={{ padding: 48, display: "flex", justifyContent: "center" }}>
        <Menu
          items={[
            { label: "Editar", onSelect: () => {} },
            { label: "Duplicar", onSelect: () => {} },
            { label: "Anular", onSelect: () => {}, danger: true },
          ]}
        />
      </div>
    </>
  ),
};

const acciones = [
  { label: "Editar", onSelect: () => {} },
  { label: "Duplicar", onSelect: () => {} },
  { label: "Anular", onSelect: () => {}, danger: true },
];

/** El panel va en un portal: la tarjeta con `overflow: hidden` no lo recorta. */
export const EnTarjetaConOverflowHidden: StoryObj<typeof Menu> = {
  render: () => (
    <div
      style={{
        width: 280,
        margin: 48,
        padding: 12,
        overflow: "hidden",
        border: "1px solid var(--lb-color-border)",
        borderRadius: "var(--lb-radius-lg)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span>Receta 12/11/2026</span>
      <Menu items={acciones} />
    </div>
  ),
};

/** Cerca del borde inferior de la ventana se abre hacia arriba. */
export const CercaDelBordeInferior: StoryObj<typeof Menu> = {
  render: () => (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "flex-start",
        padding: 16,
      }}
    >
      <Menu items={acciones} align="start" />
    </div>
  ),
};
