import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import Filters from "./Filters";

const meta: Meta<typeof Filters> = {
  title: "Datos/Filters",
  component: Filters,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;

const STATUS: Record<string, string> = {
  active: "Activo",
  cancelled: "Cancelado",
};

function Demo() {
  const [status, setStatus] = useState("active");
  const [room, setRoom] = useState("");
  const applied = [
    status && {
      id: "status",
      label: `Estado: ${STATUS[status]}`,
      onRemove: () => setStatus(""),
    },
    room && {
      id: "room",
      label: `Habitación: ${room}`,
      onRemove: () => setRoom(""),
    },
  ].filter((f): f is { id: string; label: string; onRemove: () => void } =>
    Boolean(f),
  );
  return (
    <Filters
      applied={applied}
      onClearAll={() => {
        setStatus("");
        setRoom("");
      }}
      leading={<input placeholder="Buscar" aria-label="Buscar" />}
      trailing={<button type="button">Compacta</button>}
    >
      <label>
        Estado{" "}
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Todos</option>
          <option value="active">Activo</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </label>
      <label>
        Habitación{" "}
        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          <option value="">Todas</option>
          <option value="twin">twin</option>
          <option value="double">double</option>
        </select>
      </label>
    </Filters>
  );
}

/** La vista muestra los filtros aplicados; el botón abre el cajón con los campos. */
export const Ejemplo: StoryObj<typeof Filters> = { render: () => <Demo /> };
