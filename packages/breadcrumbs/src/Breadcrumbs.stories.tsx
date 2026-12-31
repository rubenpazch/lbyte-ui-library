import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Breadcrumbs from "./Breadcrumbs";

const meta: Meta<typeof Breadcrumbs> = {
  title: "Navegación/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

const ruta = [
  { label: "Inicio", href: "#" },
  { label: "Pacientes", href: "#" },
  { label: "María de los Ángeles Huamantica Quispecondori", href: "#" },
  { label: "Recetas", href: "#" },
  { label: "Receta #218" },
];

export const Ejemplo: Story = {
  args: { items: ruta },
};

export const DosNiveles: Story = {
  args: {
    items: [{ label: "Inicio", href: "#" }, { label: "Pacientes" }],
  },
};

export const NivelSinEnlace: Story = {
  name: "Nivel sin enlace",
  args: {
    items: [
      { label: "Inicio", href: "#" },
      { label: "Pacientes", href: "#" },
      { label: "Receta #5 (en curso)" },
      { label: "Ojo derecho", href: "#" },
      { label: "Medidas" },
    ],
  },
};

export const Telefono: Story = {
  name: "Teléfono (plegada)",
  args: { items: ruta },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const NombresLargos: Story = {
  name: "Teléfono con nombres largos",
  args: {
    items: [
      { label: "Inicio", href: "#" },
      { label: "Pacientes", href: "#" },
      { label: "María de los Ángeles Huamantica Quispecondori", href: "#" },
      { label: "Receta #218 del 30 de noviembre de 2026" },
    ],
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const TelefonoSinPlegar: Story = {
  name: "Teléfono sin plegar (collapse={false})",
  args: { items: ruta, collapse: false },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const EnIngles: Story = {
  name: "En inglés (labels)",
  args: {
    items: [
      { label: "Home", href: "#" },
      { label: "Patients", href: "#" },
      { label: "Jane Doe", href: "#" },
      { label: "Prescription #218" },
    ],
    labels: { navigation: "Breadcrumbs", showMore: "Show more" },
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
