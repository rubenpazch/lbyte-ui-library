import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import NumericUpPicker, { type NumericUpPickerProps } from "./NumericUpPicker";

function Campo(props: Partial<NumericUpPickerProps>) {
  const [v, setV] = useState("");
  return (
    <>
      <NumericUpPicker label="Esfera" value={v} onChange={setV} {...props} />
      <button onClick={() => setV("5.00")}>Otro valor</button>
    </>
  );
}
const campo = () => screen.getByLabelText("Esfera");
const escribir = (value: string) => {
  fireEvent.focus(campo());
  fireEvent.change(campo(), { target: { value } });
  fireEvent.blur(campo());
};
const aviso = () => screen.queryByRole("status");

it("al ajustar al límite dice qué se escribió y a cuánto se cambió", () => {
  render(<Campo min={-20} max={20} showSign />);
  escribir("300");
  expect(campo()).toHaveValue("+20.00");
  expect(aviso()).toHaveTextContent(
    "+300 está fuera del límite: se cambió a +20.00.",
  );
  expect(campo()).toHaveAccessibleDescription(/fuera del límite/);
  // No es un dato correcto confirmado: el campo no se pinta de verde.
  expect(screen.getByTestId("stepper-container").className).not.toMatch(
    /stepperSuccess/,
  );
});

it("también por debajo, con enteros y con valores siempre negativos", () => {
  const { unmount } = render(<Campo min={1} max={9} integerOnly />);
  escribir("0");
  expect(aviso()).toHaveTextContent("0 está fuera del límite: se cambió a 1.");
  unmount();
  render(<Campo min={-10} max={-0.25} alwaysNegative />);
  escribir("30");
  expect(aviso()).toHaveTextContent(
    "-30 está fuera del límite: se cambió a -10.00.",
  );
});

it("dentro del rango no avisa, aunque se redondee", () => {
  render(<Campo min={0} max={20} />);
  escribir("1.239");
  expect(campo()).toHaveValue("1.24");
  expect(aviso()).not.toBeInTheDocument();
});

it("el aviso se va al corregir, al salir otra vez o si la app pone otro valor", () => {
  render(<Campo min={0} max={20} />);
  escribir("300");
  fireEvent.click(screen.getByRole("button", { name: "Disminuir" }));
  expect(aviso()).not.toBeInTheDocument();
  escribir("300");
  fireEvent.click(screen.getByText("Otro valor"));
  expect(aviso()).not.toBeInTheDocument();
  escribir("300");
  fireEvent.focus(campo());
  fireEvent.blur(campo());
  expect(aviso()).not.toBeInTheDocument();
});

it("el error de la app va primero", () => {
  render(<Campo min={0} max={20} error="Revisa la receta" />);
  escribir("300");
  expect(aviso()).not.toBeInTheDocument();
  expect(screen.getByRole("alert")).toHaveTextContent("Revisa la receta");
});
