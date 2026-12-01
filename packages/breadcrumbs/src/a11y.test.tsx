import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);
import Breadcrumbs from "./Breadcrumbs";

// Accesibilidad automática (axe): debe pasar sin violaciones, también con el menú «…» abierto.
it("no tiene problemas de accesibilidad (axe)", async () => {
  render(
    <Breadcrumbs
      items={[
        { label: "Inicio", href: "/" },
        { label: "Pacientes", href: "/pacientes" },
        { label: "Receta #5" },
        { label: "Ojo derecho", href: "/recetas/5/od" },
        { label: "Medidas" },
      ]}
    />,
  );
  // "region" es una regla de página completa: no aplica a un componente aislado.
  const opciones = { rules: { region: { enabled: false } } };
  expect(await axe(document.body, opciones)).toHaveNoViolations();
  fireEvent.click(screen.getByRole("button", { name: "Mostrar más" }));
  expect(await axe(document.body, opciones)).toHaveNoViolations();
});
