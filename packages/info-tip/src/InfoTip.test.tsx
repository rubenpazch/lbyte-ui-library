import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import InfoTip from "./InfoTip";

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it("el icono se nombra con su texto y lo muestra al enfocarlo", () => {
  render(<InfoTip text="Hora en que el hotel recibe al grupo." />);
  const icono = screen.getByRole("img", {
    name: "Hora en que el hotel recibe al grupo.",
  });
  expect(icono).toHaveAttribute("tabindex", "0");
  fireEvent.focus(icono);
  act(() => jest.advanceTimersByTime(0));
  expect(screen.getByRole("tooltip")).toHaveTextContent(
    "Hora en que el hotel recibe al grupo.",
  );
});

it("una advertencia va en el color de advertencia, el icono y el tooltip", () => {
  render(<InfoTip text="Falta el hotel de esta noche." tone="warning" />);
  const icono = screen.getByRole("img", {
    name: "Falta el hotel de esta noche.",
  });
  expect(icono).toHaveAttribute("data-tone", "warning");
  expect(icono).toHaveClass("warning");
  fireEvent.focus(icono);
  act(() => jest.advanceTimersByTime(0));
  expect(screen.getByRole("tooltip").className).toMatch(/warning/);
});
