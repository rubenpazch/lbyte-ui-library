import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RadioButton from "./RadioButton";

describe("RadioButton: atributos nativos", () => {
  it("pasa aria-*, data-* y autoFocus al input", () => {
    render(
      <RadioButton
        name="fuente-nombre"
        value="ot"
        label="OT"
        aria-label="Usar el nombre de la OT"
        data-testid="ot-patient-name-ot"
        autoFocus
      />,
    );
    const input = screen.getByRole("radio", {
      name: "Usar el nombre de la OT",
    });
    expect(input).toHaveAttribute("data-testid", "ot-patient-name-ot");
    expect(input).toHaveFocus();
  });

  it("sus props propios ganan sobre los nativos", () => {
    const onChange = jest.fn();
    render(
      <RadioButton
        name="fuente"
        value="sistema"
        label="Sistema"
        error="Elige una"
        aria-invalid={false}
        onChange={onChange}
      />,
    );
    const input = screen.getByRole("radio", { name: "Sistema" });
    expect(input).toHaveAttribute("type", "radio");
    expect(input).toHaveAttribute("aria-invalid", "true");
    fireEvent.click(input);
    expect(onChange).toHaveBeenCalledWith("sistema");
  });
});
