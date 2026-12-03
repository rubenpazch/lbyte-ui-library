import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import SidebarUser from "./SidebarUser";

expect.extend(toHaveNoViolations);

// "region" es una regla de página completa: no aplica a un componente aislado.
const reglas = { rules: { region: { enabled: false } } };

it("no tiene problemas de accesibilidad, ancho ni colapsado (axe)", async () => {
  const { rerender } = render(
    <SidebarUser name="Ana Quispe" detail="Operadora" onSignOut={() => {}} />,
  );
  expect(await axe(document.body, reglas)).toHaveNoViolations();
  rerender(
    <SidebarUser
      name="Ana Quispe"
      detail="Operadora"
      collapsed
      onSignOut={() => {}}
    />,
  );
  expect(await axe(document.body, reglas)).toHaveNoViolations();
});
