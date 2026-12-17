import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Modal from "@rubenpazch/modal";
import Tooltip from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Presentación/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
};
export default meta;

export const Ejemplo: StoryObj<typeof Tooltip> = {
  render: () => (
    <>
      <div style={{ padding: 48 }}>
        <Tooltip content="Eliminar registro">
          <button>🗑</button>
        </Tooltip>
      </div>
    </>
  ),
};

const ayuda =
  "Se calcula con el vuelo real de cada programa: si cambia el vuelo, cambia la hora.";

/**
 * En los bordes de un Modal: la ayuda se ve completa aunque el cuerpo de la ventana la recortaría,
 * y pasa al otro lado si en el suyo no cabe.
 */
export const DentroDeUnModal: StoryObj<typeof Tooltip> = {
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "40rem" } },
  },
  render: () => (
    <Modal open onClose={() => {}} title="Servicios" size="sm">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Tooltip content={ayuda}>
          <button>Arriba</button>
        </Tooltip>
        <Tooltip content={ayuda} placement="bottom">
          <button>Abajo</button>
        </Tooltip>
        <Tooltip content={ayuda} placement="right">
          <button>Derecha</button>
        </Tooltip>
      </div>
    </Modal>
  ),
};

/** Junto al borde de la pantalla y en un marco que recorta: se acomoda para verse completa. */
export const EnLosBordes: StoryObj<typeof Tooltip> = {
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "40rem" } },
  },
  render: () => (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <Tooltip content={ayuda}>
        <button>Esquina izquierda</button>
      </Tooltip>
      <Tooltip content={ayuda}>
        <button>Esquina derecha</button>
      </Tooltip>
    </div>
  ),
};
