import fs from "fs";
import path from "path";
import React from "react";
import { render, screen } from "@testing-library/react";
import { Pagination } from "./index";

const flecha = (name: string) =>
  screen.getByRole("button", { name }).querySelector("svg")!;

describe("Flechas de Pagination", () => {
  it("anterior apunta a la izquierda y siguiente a la derecha, sin clases de Tailwind", () => {
    render(<Pagination count={8} page={2} />);
    const anterior = flecha("Página anterior");
    const siguiente = flecha("Página siguiente");
    // El trazo base apunta hacia abajo: 90° lo lleva a la izquierda y -90° a la derecha
    expect(anterior.querySelector("path")).toHaveAttribute(
      "transform",
      "rotate(90 12 12)",
    );
    expect(siguiente.querySelector("path")).toHaveAttribute(
      "transform",
      "rotate(-90 12 12)",
    );
    for (const svg of [anterior, siguiente])
      expect(svg.getAttribute("class")).not.toMatch(/rotate/);
  });

  it("son de línea: el CSS no las rellena", () => {
    render(<Pagination count={8} page={2} />);
    expect(flecha("Página siguiente")).toHaveAttribute("fill", "none");
    // jsdom no aplica los CSS Modules: un fill en .icon le gana al atributo fill="none"
    const css = fs.readFileSync(
      path.join(__dirname, "PaginationItem.module.css"),
      "utf8",
    );
    const reglas = [...css.matchAll(/\.icon\s*\{([^}]*)\}/g)].map((m) => m[1]);
    expect(reglas.length).toBeGreaterThan(0);
    for (const regla of reglas) expect(regla).not.toMatch(/\bfill\s*:/);
  });
});
