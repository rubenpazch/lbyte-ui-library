import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import Button from "@rubenpazch/button";
import Drawer from "@rubenpazch/drawer";
import Modal from "@rubenpazch/modal";
import DateInput, { type DateInputProps } from "./DateInput";

const meta: Meta<DateInputProps> = {
  title: "Formularios/DateInput",
  component: DateInput as any,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<DateInputProps>;

const DateInputWithState = (args: DateInputProps) => {
  const [value, setValue] = useState(args.value ?? "");
  return <DateInput {...args} value={value} onChange={setValue} />;
};

export const Default: Story = {
  render: (args) => <DateInputWithState {...args} />,
  args: {
    label: "Date",
    value: "",
    placeholder: "MM/DD/YYYY",
  },
};

export const Required: Story = {
  render: (args) => <DateInputWithState {...args} />,
  args: {
    label: "Appointment Date",
    value: "",
    required: true,
    placeholder: "MM/DD/YYYY",
  },
};

export const WithError: Story = {
  render: (args) => <DateInputWithState {...args} />,
  args: {
    label: "Date",
    value: "",
    error: "Fecha inválida",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    value: "2024-08-15",
    disabled: true,
  },
};

export const WithRange: Story = {
  render: (args) => <DateInputWithState {...args} />,
  args: {
    label: "Range",
    value: "",
    minDate: "2024-01-01",
    maxDate: "2024-12-31",
  },
};

export const SpanishLocale: Story = {
  render: (args) => <DateInputWithState {...args} />,
  args: {
    label: "Fecha",
    value: "",
    locale: "es",
    placeholder: "DD/MM/YYYY",
  },
};

const columna = { display: "grid", gap: "var(--lb-space-4)" } as const;

const Fechas = ({ filas }: { filas: number }) => (
  <div style={columna}>
    {Array.from({ length: filas }, (_, i) => (
      <DateInputWithState
        key={i}
        label={`Fecha ${i + 1}`}
        value=""
        onChange={() => {}}
        locale="es"
      />
    ))}
  </div>
);

const VentanaConFechas = ({ filas }: { filas: number }) => {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir ventana</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Editar la salida"
        footer={<Button onClick={() => setOpen(false)}>Guardar</Button>}
      >
        <Fechas filas={filas} />
      </Modal>
    </>
  );
};

/**
 * Dentro de un Modal con un solo campo: el calendario se ve completo por encima del borde y del
 * pie de la ventana. Escape cierra primero el calendario y después la ventana.
 */
export const DentroDeUnModal: Story = {
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "40rem" } },
  },
  render: () => <VentanaConFechas filas={1} />,
};

/** Con muchos campos: el calendario se acomoda en la pantalla y sigue a su campo al desplazar. */
export const DentroDeUnModalConDesplazamiento: Story = {
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "40rem" } },
  },
  render: () => <VentanaConFechas filas={12} />,
};

const PanelConFechas = () => {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir panel</Button>
      <Drawer isOpen={open} onClose={() => setOpen(false)} title="Filtros">
        <Fechas filas={10} />
      </Drawer>
    </>
  );
};

/** Dentro de un Drawer más angosto que el calendario: no se corta por los lados. */
export const DentroDeUnDrawer: Story = {
  parameters: {
    layout: "fullscreen",
    docs: { story: { inline: false, height: "40rem" } },
  },
  render: () => <PanelConFechas />,
};

/** En un formulario: pasa por encima de los campos que siguen, sin moverlos. */
export const EnUnFormulario: Story = {
  parameters: {
    layout: "padded",
    docs: { story: { inline: false, height: "40rem" } },
  },
  render: () => (
    <div style={{ maxWidth: "32rem" }}>
      <Fechas filas={7} />
    </div>
  ),
};

/** Fecha de nacimiento: el título del mes abre los años; de ahí al mes y al día. */
export const FechaDeNacimiento: Story = {
  render: () => (
    <DateInputWithState
      label="Fecha de nacimiento"
      value="1985-03-20"
      onChange={() => {}}
      maxDate="2026-12-31"
    />
  ),
};

/** Solo lectura: se ve la fecha, sin calendario. */
export const SoloLectura: Story = {
  render: () => (
    <DateInputWithState
      label="Fecha de registro"
      value="2026-03-20"
      onChange={() => {}}
      readOnly
    />
  ),
};
