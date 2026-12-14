import React, { useState } from "react";
import {
  act,
  createEvent,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import Autocomplete from "./Autocomplete";

// El mouse y la lista: pasar por una opción no la desplaza (un clic caía en otra o en ninguna),
// y presionar una opción no le quita el foco al campo (un clic lento la elige igual).
const horas = ["08:00", "08:15", "08:30", "08:45"].map((h) => ({
  value: h,
  label: h,
}));

function Hora() {
  const [v, setV] = useState<string | number | null>(null);
  return (
    <>
      <Autocomplete
        label="Hora"
        freeSolo
        value={v}
        onChange={setV}
        options={horas}
      />
      <output data-testid="valor">{String(v)}</output>
    </>
  );
}

beforeEach(() => {
  Element.prototype.scrollIntoView = jest.fn();
  jest.useFakeTimers();
});
afterEach(() => jest.useRealTimers());

it("desplaza la lista solo cuando la opción se marca con el teclado", () => {
  render(<Hora />);
  const input = screen.getByRole("combobox", { name: "Hora" });
  fireEvent.focus(input);

  fireEvent.mouseEnter(screen.getByRole("option", { name: "08:30" }));
  expect(screen.getByRole("option", { name: "08:30" })).toHaveAttribute(
    "data-highlighted",
    "true",
  );
  expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();

  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(screen.getByRole("option", { name: "08:45" })).toHaveAttribute(
    "data-highlighted",
    "true",
  );
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(1);
});

it("presionar una opción no quita el foco al campo, y un clic lento la elige", () => {
  render(<Hora />);
  const input = screen.getByRole("combobox", { name: "Hora" });
  input.focus();
  fireEvent.focus(input);

  const opcion = screen.getByRole("option", { name: "08:15" });
  const presion = createEvent.mouseDown(opcion);
  fireEvent(opcion, presion);
  expect(presion.defaultPrevented).toBe(true);

  // Más tiempo que la espera del blur: la lista sigue ahí
  act(() => jest.advanceTimersByTime(500));
  fireEvent.click(screen.getByRole("option", { name: "08:15" }));
  expect(screen.getByTestId("valor")).toHaveTextContent("08:15");
});
