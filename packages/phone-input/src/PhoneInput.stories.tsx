import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import PhoneInput, { type PhoneInputProps } from "./PhoneInput";

/** Controlado, como en un formulario. */
const Controlado = (args: PhoneInputProps) => {
  const [valor, setValor] = useState(args.value);
  const [pais, setPais] = useState(args.country);
  return (
    <div style={{ width: "min(36rem, 90vw)" }}>
      <PhoneInput
        {...args}
        value={valor}
        country={pais}
        onChange={setValor}
        onCountryChange={setPais}
      />
    </div>
  );
};

const meta: Meta<PhoneInputProps> = {
  title: "Formularios/PhoneInput",
  component: PhoneInput,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  render: (args) => <Controlado {...args} />,
  args: {
    label: "Teléfono",
    value: "",
    country: "PE",
    onChange: () => {},
    onCountryChange: () => {},
  },
};

export default meta;
type Story = StoryObj<PhoneInputProps>;

export const Vacio: Story = { name: "Vacío" };

export const Valido: Story = {
  name: "Número válido",
  args: { value: "912 345 678", required: true },
};

export const Incompleto: Story = {
  name: "Incompleto (error de formato)",
  args: { value: "912 34" },
};

export const EstadosUnidos: Story = {
  name: "Otro país",
  args: { country: "US", value: "(201) 555-0123" },
};

export const Deshabilitado: Story = {
  args: { value: "912 345 678", disabled: true },
};
