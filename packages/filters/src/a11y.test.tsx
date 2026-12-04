import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import Filters from "./Filters";

expect.extend(toHaveNoViolations);

// "region" es una regla de página completa: no aplica a un componente aislado.
const reglas = { rules: { region: { enabled: false } } };

it("no tiene problemas de accesibilidad, con filtros aplicados y con el cajón abierto (axe)", async () => {
  const applied = [
    { id: "status", label: "Estado: Activo", onRemove: () => {} },
  ];
  const fields = (
    <label>
      Estado
      <select defaultValue="active">
        <option value="active">Activo</option>
      </select>
    </label>
  );
  const { rerender } = render(
    <Filters applied={applied} onClearAll={() => {}}>
      {fields}
    </Filters>,
  );
  expect(await axe(document.body, reglas)).toHaveNoViolations();
  rerender(
    <Filters applied={applied} onClearAll={() => {}} open>
      {fields}
    </Filters>,
  );
  expect(await axe(document.body, reglas)).toHaveNoViolations();
});
