import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import Textarea from "./Textarea";

const meta: Meta<typeof Textarea> = {
  title: "Formularios/Textarea",
  component: Textarea,
  tags: ["autodocs"],
};
export default meta;

const Demo = () => {
  const [v, setV] = useState("");
  return (
    <div style={{ maxWidth: 420 }}>
      <Textarea
        label="Motivo de anulación"
        value={v}
        onChange={setV}
        maxLength={300}
        hint="Se mostrará en el historial."
      />
    </div>
  );
};

export const Ejemplo: StoryObj<typeof Textarea> = { render: () => <Demo /> };

const LARGO =
  "El paciente pide montura liviana, lunas con filtro de luz azul y antirreflejo. " +
  "Trabaja muchas horas frente a la computadora y maneja de noche. Prefiere recoger " +
  "los lentes el sábado por la mañana y pagar el saldo en efectivo al recoger.";

/** El área crece con el texto: se lee completo, sin barra de desplazamiento. */
export const TextoLargo: StoryObj<typeof Textarea> = {
  render: () => {
    const [v, setV] = useState(LARGO);
    return (
      <div style={{ maxWidth: 320 }}>
        <Textarea label="Notas" value={v} onChange={setV} rows={2} />
      </div>
    );
  },
};

/** Con `maxRows` crece hasta ese tope y luego aparece la barra. */
export const ConTope: StoryObj<typeof Textarea> = {
  render: () => {
    const [v, setV] = useState(LARGO + " " + LARGO);
    return (
      <div style={{ maxWidth: 320 }}>
        <Textarea
          label="Notas"
          value={v}
          onChange={setV}
          rows={2}
          maxRows={4}
        />
      </div>
    );
  },
};

/** `autoResize={false}`: el área nativa de alto fijo, que esconde lo que no cabe. */
export const AltoFijo: StoryObj<typeof Textarea> = {
  render: () => {
    const [v, setV] = useState(LARGO);
    return (
      <div style={{ maxWidth: 320 }}>
        <Textarea
          label="Notas"
          value={v}
          onChange={setV}
          rows={2}
          autoResize={false}
        />
      </div>
    );
  },
};
