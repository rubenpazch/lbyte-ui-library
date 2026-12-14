import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import TreeView from "./TreeView";

expect.extend(toHaveNoViolations);

// Accesibilidad automática (axe): debe pasar sin violaciones.
it("no tiene problemas de accesibilidad (axe)", async () => {
  render(
    <TreeView
      label="Ciudades"
      nodes={[
        {
          id: "cusco",
          label: "Cusco",
          children: [{ id: "calca", label: "Calca" }],
        },
        { id: "lima", label: "Lima" },
      ]}
    />,
  );
  // "region" es una regla de página completa: no aplica a un componente aislado.
  const resultado = await axe(document.body, {
    rules: { region: { enabled: false } },
  });
  expect(resultado).toHaveNoViolations();
});
