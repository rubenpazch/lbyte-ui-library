import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Autocomplete from "@rubenpazch/autocomplete";
import DateInput from "@rubenpazch/date-input";
import IconButton from "@rubenpazch/icon-button";
import { TrashIcon } from "@rubenpazch/icons";
import MoneyInput from "@rubenpazch/money-input";
import NumericUpPicker from "@rubenpazch/numeric-up-picker";
import Select from "@rubenpazch/select";
import TextInput from "@rubenpazch/text-input";
import TimeInput from "@rubenpazch/time-input";

/**
 * Los campos de formulario del mismo tamaño miden lo mismo: en una fila, sus
 * etiquetas y sus cajas quedan alineadas, sea cual sea el componente. `sm` para
 * filas compactas (tablas, paneles, varios campos en una línea), `md` por
 * defecto y `lg` para formularios cortos y pantallas táctiles.
 */
const meta: Meta = {
  title: "Formularios/Tamaños alineados",
  parameters: { layout: "padded" },
};
export default meta;

type Size = "sm" | "md" | "lg";

const SIZES: Size[] = ["sm", "md", "lg"];

const OPCIONES = [
  { value: "lima", label: "Hotel Plaza · Lima" },
  { value: "cusco", label: "Casa Andina · Cusco" },
];

function Fila({ size }: { size: Size }) {
  const [hotel, setHotel] = useState("lima");
  const [noche, setNoche] = useState("1");
  const [texto, setTexto] = useState("");
  const [hora, setHora] = useState("08:30");
  const [servicio, setServicio] = useState<string | number | null>(
    "Traslado aeropuerto - hotel",
  );
  const [fecha, setFecha] = useState("2027-01-05");
  const [monto, setMonto] = useState<number | null>(120);
  return (
    <div
      data-fila={size}
      style={{
        display: "grid",
        gridTemplateColumns:
          "minmax(10rem, 2fr) minmax(7rem, 1fr) minmax(9rem, 1.5fr) minmax(7rem, 1fr) minmax(12rem, 2fr) minmax(10rem, 1.5fr) minmax(8rem, 1fr) auto",
        alignItems: "end",
        gap: "var(--lb-space-3)",
      }}
    >
      <Select
        size={size}
        label="Hotel"
        value={hotel}
        onChange={setHotel}
        options={OPCIONES}
      />
      <NumericUpPicker
        size={size}
        label="Noche"
        value={noche}
        onChange={setNoche}
        min={1}
        integerOnly
      />
      <TextInput
        size={size}
        label="Check in"
        value={texto}
        onChange={setTexto}
        placeholder="14:00 hrs."
      />
      <TimeInput size={size} label="Hora" value={hora} onChange={setHora} />
      <Autocomplete
        size={size}
        label="Servicio"
        freeSolo
        value={servicio}
        onChange={setServicio}
        options={[
          {
            value: "Traslado aeropuerto - hotel",
            label: "Traslado aeropuerto - hotel",
          },
          { value: "Visita a la ciudad", label: "Visita a la ciudad" },
        ]}
      />
      <DateInput size={size} label="Fecha" value={fecha} onChange={setFecha} />
      <MoneyInput size={size} label="Monto" value={monto} onChange={setMonto} />
      <IconButton
        size={size}
        icon={<TrashIcon />}
        aria-label="Quitar"
        variant="ghost"
      />
    </div>
  );
}

/** Una fila por tamaño: cada caja mide lo mismo que las otras de su fila. */
export const TresTamanos: StoryObj = {
  name: "sm, md y lg",
  render: () => (
    <div style={{ display: "grid", gap: "var(--lb-space-8)" }}>
      {SIZES.map((size) => (
        <Fila key={size} size={size} />
      ))}
    </div>
  ),
};
