import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import IconButton from "@rubenpazch/icon-button";
import { CityIcon, EditIcon } from "@rubenpazch/icons";
import TreeView, { type TreeViewProps } from "./TreeView";

const meta: Meta<TreeViewProps> = {
  title: "Components/TreeView",
  component: TreeView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<TreeViewProps>;

const editar = (nombre: string) => (
  <IconButton
    size="sm"
    quiet
    icon={<EditIcon size="sm" />}
    aria-label={`Editar ${nombre}`}
  />
);

/** Ciudades con sus provincias y distritos (datos inventados). */
export const Lugares: Story = {
  args: {
    label: "Ciudades",
    nodes: [
      {
        id: "cusco",
        label: "Cusco",
        icon: <CityIcon size="sm" />,
        meta: "2 provincias",
        actions: editar("Cusco"),
        children: [
          {
            id: "urubamba",
            label: "Urubamba",
            meta: "2 distritos",
            actions: editar("Urubamba"),
            children: [
              {
                id: "ollantaytambo",
                label: "Ollantaytambo",
                actions: editar("Ollantaytambo"),
              },
              {
                id: "machupicchu",
                label: "Machupicchu",
                actions: editar("Machupicchu"),
              },
            ],
          },
          { id: "calca", label: "Calca", meta: "Sin distritos" },
        ],
      },
      {
        id: "lima",
        label: "Lima",
        icon: <CityIcon size="sm" />,
        meta: "Sin provincias",
      },
    ],
  },
};

/** Un nodo empieza cerrado con `defaultClosed`. */
export const ConNodoCerrado: Story = {
  args: { ...Lugares.args, defaultClosed: ["cusco"] },
};
