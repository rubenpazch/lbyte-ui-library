import React, { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { UiLocaleProvider } from "@rubenpazch/shared";
import DensityToggle, { type Density } from "./DensityToggle";

function Tabla() {
  const [density, setDensity] = useState<Density>("comfortable");
  return (
    <>
      <DensityToggle value={density} onChange={setDensity} />
      <p>Densidad: {density}</p>
    </>
  );
}

it("muestra cuál densidad está activa y cambia al elegir la otra (también con flechas)", async () => {
  render(<Tabla />);
  const grupo = screen.getByRole("radiogroup", {
    name: "Densidad de las filas",
  });
  expect(grupo).toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "Cómoda" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "Compacta" })).not.toBeChecked();

  await userEvent.click(screen.getByRole("radio", { name: "Compacta" }));
  expect(screen.getByRole("radio", { name: "Compacta" })).toBeChecked();
  expect(screen.getByText("Densidad: compact")).toBeInTheDocument();

  await userEvent.keyboard("{ArrowLeft}");
  expect(screen.getByRole("radio", { name: "Cómoda" })).toBeChecked();
});

it("usa los textos del idioma activo", () => {
  render(
    <UiLocaleProvider locale="en">
      <DensityToggle value="compact" onChange={() => {}} />
    </UiLocaleProvider>,
  );
  expect(
    screen.getByRole("radiogroup", { name: "Row density" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("radio", { name: "Compact" })).toBeChecked();
});
