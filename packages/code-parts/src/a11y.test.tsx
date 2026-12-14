import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import CodeParts from "./CodeParts";

expect.extend(toHaveNoViolations);

// Accesibilidad automática (axe): debe pasar sin violaciones.
it("no tiene problemas de accesibilidad (axe)", async () => {
  render(
    <CodeParts
      parts={[
        { text: "XX-", tone: "muted" },
        { text: "TST", tone: "blue" },
      ]}
    />,
  );
  const resultado = await axe(document.body, {
    rules: { region: { enabled: false } },
  });
  expect(resultado).toHaveNoViolations();
});
