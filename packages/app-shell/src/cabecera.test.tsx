import fs from "node:fs";
import path from "node:path";
import React from "react";
import { render, screen } from "@testing-library/react";
import AppShell from "./AppShell";

const sections = [{ items: [{ label: "Inicio", href: "/" }] }];
const cabecera = () => screen.getByRole("banner");

describe("AppShell: cabecera solo cuando hace falta", () => {
  it("sin título ni acciones, la cabecera se marca como vacía (solo ☰ en celular)", () => {
    render(
      <AppShell sections={sections}>
        <p>contenido</p>
      </AppShell>,
    );
    expect(cabecera().className).toMatch(/headerEmpty/);
    expect(
      screen.getByRole("button", { name: "Abrir menú" }),
    ).toBeInTheDocument();
  });

  it("con acciones o con título, la cabecera se muestra como siempre", () => {
    const { rerender } = render(
      <AppShell sections={sections} headerActions={<button>Salir</button>}>
        <p>contenido</p>
      </AppShell>,
    );
    expect(cabecera().className).not.toMatch(/headerEmpty/);
    rerender(
      <AppShell sections={sections} title="Cobros">
        <p>contenido</p>
      </AppShell>,
    );
    expect(cabecera().className).not.toMatch(/headerEmpty/);
  });

  it("la hoja de estilos oculta la cabecera vacía desde 768 px y en celular con barra inferior", () => {
    const css = fs
      .readFileSync(path.join(__dirname, "AppShell.module.css"), "utf8")
      .replace(/\s+/g, " ");
    expect(css).toMatch(
      /@media \(min-width: 768px\) \{ \.headerEmpty \{ display: none; \} \}/,
    );
    expect(css).toMatch(/\.withBottomNav \.headerEmpty \{ display: none; \}/);
  });
});
