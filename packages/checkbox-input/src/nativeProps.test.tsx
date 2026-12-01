import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CheckboxInput from "./CheckboxInput";

describe("CheckboxInput: atributos nativos", () => {
  it("pasa aria-*, data-* y autoFocus al input", () => {
    render(
      <CheckboxInput
        label="Usar la nota"
        aria-label="Usar la nota para la esfera del ojo derecho"
        data-testid="ot-overwrite-od-sphere"
        autoFocus
        form="formulario-ot"
      />,
    );
    const input = screen.getByRole("checkbox", {
      name: "Usar la nota para la esfera del ojo derecho",
    });
    expect(input).toHaveAttribute("data-testid", "ot-overwrite-od-sphere");
    expect(input).toHaveAttribute("form", "formulario-ot");
    expect(input).toHaveFocus();
  });

  it("sus props propios ganan sobre los nativos", () => {
    const onChange = jest.fn();
    render(
      <CheckboxInput
        label="Acepto"
        description="Lee las condiciones"
        aria-describedby="otro"
        onChange={onChange}
      />,
    );
    const input = screen.getByRole("checkbox", { name: "Acepto" });
    expect(input).toHaveAttribute("type", "checkbox");
    expect(input).toHaveAccessibleDescription("Lee las condiciones");
    fireEvent.click(input);
    expect(onChange).toHaveBeenCalledWith(true);
  });
});
