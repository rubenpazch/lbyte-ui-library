import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UiLocaleProvider } from "@rubenpazch/shared";
import TreeView, { type TreeNode } from "./TreeView";

// Ciudades → provincias → distritos, inventados
const nodos: TreeNode[] = [
  {
    id: "cusco",
    label: "Cusco",
    meta: "2 provincias",
    actions: <button type="button">Editar Cusco</button>,
    children: [
      {
        id: "urubamba",
        label: "Urubamba",
        children: [{ id: "ollantaytambo", label: "Ollantaytambo" }],
      },
      { id: "calca", label: "Calca" },
    ],
  },
  { id: "lima", label: "Lima" },
];

it("muestra el árbol abierto, con la nota y las acciones de cada nodo", () => {
  render(<TreeView nodes={nodos} label="Ciudades" />);
  expect(screen.getByRole("list", { name: "Ciudades" })).toBeInTheDocument();
  expect(screen.getByText("Ollantaytambo")).toBeInTheDocument();
  expect(screen.getByText("2 provincias")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Editar Cusco" }),
  ).toBeInTheDocument();
  // Lima no tiene hijos: no tiene botón para abrir
  expect(
    screen.queryByRole("button", { name: /Lima/ }),
  ).not.toBeInTheDocument();
});

it("cierra y abre un nodo con su botón, que dice si está abierto", async () => {
  render(<TreeView nodes={nodos} label="Ciudades" />);
  const boton = screen.getByRole("button", { name: "Cerrar Urubamba" });
  expect(boton).toHaveAttribute("aria-expanded", "true");

  await userEvent.click(boton);
  expect(screen.queryByText("Ollantaytambo")).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Abrir Urubamba" }),
  ).toHaveAttribute("aria-expanded", "false");

  await userEvent.click(screen.getByRole("button", { name: "Abrir Urubamba" }));
  expect(screen.getByText("Ollantaytambo")).toBeInTheDocument();
});

it("empieza con los nodos de defaultClosed cerrados", () => {
  render(<TreeView nodes={nodos} label="Ciudades" defaultClosed={["cusco"]} />);
  expect(screen.queryByText("Urubamba")).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Abrir Cusco" }),
  ).toBeInTheDocument();
});

it("usa los textos del idioma activo", () => {
  render(
    <UiLocaleProvider locale="en">
      <TreeView nodes={nodos} label="Cities" />
    </UiLocaleProvider>,
  );
  expect(
    screen.getByRole("button", { name: "Collapse Cusco" }),
  ).toBeInTheDocument();
});
