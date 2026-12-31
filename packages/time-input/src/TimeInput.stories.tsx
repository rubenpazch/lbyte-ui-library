import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import TimeInput from "./TimeInput";

const meta: Meta<typeof TimeInput> = {
  title: "Formularios/TimeInput",
  component: TimeInput,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof TimeInput>;

function Hora(props: Partial<React.ComponentProps<typeof TimeInput>>) {
  const [value, setValue] = useState(props.value ?? "");
  return (
    <div style={{ maxWidth: 240 }}>
      <TimeInput label="Hora" {...props} value={value} onChange={setValue} />
    </div>
  );
}

/** Se escribe ("830" queda 08:30 al salir) o se elige de la lista, cada 15 minutos. */
export const Basico: Story = { name: "Básico", render: () => <Hora /> };

/** Con un valor que no es hora: "Several" va primero y no se normaliza. */
export const ConOpcionesFijas: Story = {
  name: "Con opciones fijas",
  render: () => <Hora value="Several" extraOptions={["Several"]} />,
};

/** Cada 30 minutos, de 06:00 a 22:00. */
export const RangoYPaso: Story = {
  name: "Rango y paso",
  render: () => <Hora value="07:30" step={30} min="06:00" max="22:00" />,
};

/** Hora inválida: la app decide el mensaje. */
export const ConError: Story = {
  name: "Con error",
  render: () => (
    <Hora value="25:00" error="Escribe la hora como HH:MM (24 h)." />
  ),
};

/** Los tres tamaños, como los demás campos. */
export const Tamanos: Story = {
  name: "Tamaños",
  render: () => (
    <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
      <Hora size="sm" value="08:00" />
      <Hora size="md" value="12:30" />
      <Hora size="lg" value="17:15" />
    </div>
  ),
};
