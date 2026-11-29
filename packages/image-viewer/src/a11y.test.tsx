import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import ImageViewer from "./ImageViewer";

expect.extend(toHaveNoViolations);

// Accesibilidad automática (axe): debe pasar sin violaciones.
it("no tiene problemas de accesibilidad (axe)", async () => {
  render(
    <ImageViewer
      images={[
        { id: 1, src: "/a.jpg", caption: "Foto 1" },
        { id: 2, src: "/b.jpg", caption: "Foto 2" },
      ]}
      onClose={() => {}}
      onDownload={() => {}}
      onOpenInNewTab={() => {}}
    />,
  );
  const resultado = await axe(document.body, {
    rules: { region: { enabled: false } },
  });
  expect(resultado).toHaveNoViolations();
});
