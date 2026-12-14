import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import InfoTip, { type InfoTipProps } from "./InfoTip";

const meta: Meta<InfoTipProps> = {
  title: "Components/InfoTip",
  component: InfoTip,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<InfoTipProps>;

/** Qué significa un campo. */
export const Info: Story = {
  args: {
    text: "Hora en que el hotel recibe al grupo; si se deja vacía, la del catálogo.",
  },
};

/** Qué le falta: en color de advertencia. */
export const Advertencia: Story = {
  args: { text: "Falta el hotel de esta noche.", tone: "warning" },
};

/** Junto al título de un campo. */
export const JuntoAUnTitulo: Story = {
  render: (args) => (
    <span
      style={{
        display: "inline-flex",
        gap: "var(--lb-space-1)",
        alignItems: "center",
      }}
    >
      Check-in <InfoTip {...args} />
    </span>
  ),
  args: Info.args,
};
