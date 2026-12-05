import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import DensityToggle, { type Density } from "./DensityToggle";

const meta: Meta<typeof DensityToggle> = {
  title: "Datos/DensityToggle",
  component: DensityToggle,
  tags: ["autodocs"],
};
export default meta;

export const Ejemplo: StoryObj<typeof DensityToggle> = {
  render: () => {
    const [density, setDensity] = useState<Density>("comfortable");
    return <DensityToggle value={density} onChange={setDensity} />;
  },
};

export const Mediano: StoryObj<typeof DensityToggle> = {
  render: () => {
    const [density, setDensity] = useState<Density>("compact");
    return <DensityToggle size="md" value={density} onChange={setDensity} />;
  },
};
