import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import MoneyInput from "./MoneyInput";
import { formatMoney } from "./MoneyInput";
const meta: Meta<typeof MoneyInput> = {
  title: "Formularios/MoneyInput",
  component: MoneyInput,
  tags: ["autodocs"],
};
export default meta;

const Demo = () => {
  const [v, setV] = useState<number | null>(1250.5);
  return (
    <div style={{ maxWidth: 280, display: "grid", gap: 8 }}>
      <MoneyInput label="Monto de la cuota" value={v} onChange={setV} />
      <small>Valor: {formatMoney(v)}</small>
    </div>
  );
};

export const Ejemplo: StoryObj<typeof MoneyInput> = { render: () => <Demo /> };

const ConTope = ({ clampOnBlur }: { clampOnBlur: boolean }) => {
  const [v, setV] = useState<number | null>(null);
  return (
    <div style={{ maxWidth: 280 }}>
      <MoneyInput
        label="Adelanto"
        value={v}
        onChange={setV}
        max={100}
        clampOnBlur={clampOnBlur}
        hint="Hasta S/ 100.00"
      />
    </div>
  );
};

/** Escribe 5000 y sal del campo: se ajusta al máximo y el campo lo dice. */
export const AjustaYAvisa: StoryObj<typeof MoneyInput> = {
  render: () => <ConTope clampOnBlur />,
};

/** Con `clampOnBlur={false}` el monto se queda como se escribió y el campo marca error. */
export const SinAjustar: StoryObj<typeof MoneyInput> = {
  render: () => <ConTope clampOnBlur={false} />,
};
