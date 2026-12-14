import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Tooltip from "@rubenpazch/tooltip";
import CodeParts, { type CodePartsProps } from "./CodeParts";

const meta: Meta<CodePartsProps> = {
  title: "Components/CodeParts",
  component: CodeParts,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<CodePartsProps>;

/** Un código de producto inventado: serie, duración, programa, día de salida y año. */
export const CodigoDeProducto: Story = {
  args: {
    parts: [
      { text: "XX-", tone: "muted" },
      { text: "10D", tone: "red" },
      { text: "TST", tone: "blue" },
      { text: "PE", tone: "violet" },
      { text: "W", tone: "emerald" },
      { text: "-A", tone: "amber" },
      { text: "-30", tone: "indigo" },
    ],
  },
};

/** Dentro de un Tooltip que explica cada parte. */
export const ConTooltip: Story = {
  render: (args) => (
    <Tooltip content="10 días · programa TST · sale los miércoles · plan A · 2030">
      <CodeParts {...args} tabIndex={0} />
    </Tooltip>
  ),
  args: CodigoDeProducto.args,
};
