import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import InfoTip from "./InfoTip";

expect.extend(toHaveNoViolations);

// Accesibilidad automática (axe): debe pasar sin violaciones.
it("no tiene problemas de accesibilidad (axe)", async () => {
  render(
    <>
      <InfoTip text="Qué significa este campo." />
      <InfoTip text="Qué le falta." tone="warning" />
    </>,
  );
  const resultado = await axe(document.body, {
    rules: { region: { enabled: false } },
  });
  expect(resultado).toHaveNoViolations();
});
