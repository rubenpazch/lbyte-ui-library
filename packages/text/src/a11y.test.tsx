import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import Text, { Heading } from "./index";

expect.extend(toHaveNoViolations);

// Accesibilidad automática (axe): debe pasar sin violaciones.
it("no tiene problemas de accesibilidad (axe)", async () => {
  render(
    <main>
      <Heading level={1}>Pacientes</Heading>
      <Text tone="muted">Busca por nombre o DNI.</Text>
      <Heading level={2}>Recientes</Heading>
      <Text as="span" caps size="xs">
        Activo
      </Text>
    </main>,
  );
  // "region" es una regla de página completa: no aplica a un componente aislado.
  const resultado = await axe(document.body, {
    rules: { region: { enabled: false } },
  });
  expect(resultado).toHaveNoViolations();
});
