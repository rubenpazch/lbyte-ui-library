import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Text, { Heading } from "./index";
import type { TextSize, TextTone } from "./index";

const meta: Meta<typeof Text> = {
  title: "Presentación/Text",
  component: Text,
  tags: ["autodocs"],
  args: { children: "Ana Quispe tiene 2 recetas activas." },
};
export default meta;

type Story = StoryObj<typeof Text>;

export const Ejemplo: Story = {};

const tamaños: TextSize[] = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
];
export const Tamaños: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      {tamaños.map((s) => (
        <Text key={s} size={s}>
          {s}: Prescripción principal
        </Text>
      ))}
    </div>
  ),
};

const tonos: TextTone[] = [
  "default",
  "muted",
  "primary",
  "link",
  "danger",
  "warning",
  "success",
  "info",
  "violet",
  "indigo",
];
export const Tonos: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 4 }}>
      {tonos.map((t) => (
        <Text key={t} tone={t} weight="medium">
          tone=&quot;{t}&quot;
        </Text>
      ))}
      <div style={{ background: "var(--lb-color-primary)", padding: 8 }}>
        <Text tone="onColor">tone=&quot;onColor&quot; sobre un color</Text>
      </div>
    </div>
  ),
};

export const Rótulo: Story = {
  render: () => (
    <div>
      <Text as="span" size="xs" weight="medium" tone="muted" caps>
        Esfera
      </Text>
      <Text size="lg" weight="semibold" numeric>
        -1.25
      </Text>
    </div>
  ),
};

export const Cortes: Story = {
  render: () => (
    <div style={{ width: 220, display: "grid", gap: 12 }}>
      <Text truncate>
        truncate: un correo muy largo de una cuenta de usuario@optica.com
      </Text>
      <Text lineClamp={2}>
        lineClamp=2: una observación larga que sigue y sigue hasta pasar de dos
        líneas para ver cómo se corta con puntos suspensivos.
      </Text>
      <Text wrap="break">wrap=break: 4b6f1c2e9a7d4f0b8c3e5a1d2f6b9c0e</Text>
      <Text wrap="preLine">{"wrap=preLine:\nrespeta\nlos saltos"}</Text>
    </div>
  ),
};

export const Títulos: StoryObj<typeof Heading> = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <Heading level={1}>Nivel 1 · Gestión de Usuarios</Heading>
      <Heading level={2}>Nivel 2 · Prescripción principal</Heading>
      <Heading level={3}>Nivel 3 · Ojo derecho</Heading>
      <Heading level={4}>Nivel 4 · Montura</Heading>
      <Heading level={5}>Nivel 5 · Notas</Heading>
      <Heading level={6}>Nivel 6 · Historial</Heading>
      <Heading level={2} size="lg" weight="bold" tone="primary">
        Nivel 2 con size=&quot;lg&quot;, bold y primary
      </Heading>
    </div>
  ),
};
