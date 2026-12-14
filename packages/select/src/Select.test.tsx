import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

import Select, { type SelectOption } from "./Select";

const options: SelectOption[] = [
  { value: "admin", label: "Admin" },
  { value: "editor", label: "Editor" },
  { value: "viewer", label: "Viewer" },
];

describe("Select", () => {
  test("renders the label and every option", () => {
    render(
      <Select
        label="Role"
        value=""
        onChange={() => {}}
        options={options}
        placeholder="Choose a role"
      />,
    );

    expect(screen.getByLabelText("Role")).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Choose a role" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Admin" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Editor" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Viewer" })).toBeInTheDocument();
  });

  test("calls onChange with the selected value", () => {
    const onChange = jest.fn();
    render(
      <Select label="Role" value="" onChange={onChange} options={options} />,
    );

    fireEvent.change(screen.getByLabelText("Role"), {
      target: { value: "editor" },
    });

    expect(onChange).toHaveBeenCalledWith("editor");
  });

  test("reflects the controlled value", () => {
    render(
      <Select
        label="Role"
        value="viewer"
        onChange={() => {}}
        options={options}
      />,
    );

    expect(screen.getByLabelText<HTMLSelectElement>("Role").value).toBe(
      "viewer",
    );
  });

  test("shows an error message and marks the field invalid", () => {
    render(
      <Select
        label="Role"
        value=""
        onChange={() => {}}
        options={options}
        error="Role is required"
      />,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Role is required");
    expect(screen.getByLabelText("Role")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("can be disabled", () => {
    render(
      <Select
        label="Role"
        value=""
        onChange={() => {}}
        options={options}
        disabled
      />,
    );

    expect(screen.getByLabelText("Role")).toBeDisabled();
  });

  it("shows a warning only when there is no error", () => {
    const { rerender } = render(
      <Select
        label="Tipo"
        value=""
        onChange={() => {}}
        options={[{ value: "a", label: "A" }]}
        warning="Revisa el tipo"
      />,
    );
    const select = screen.getByLabelText("Tipo");
    expect(screen.getByText("Revisa el tipo")).toBeInTheDocument();
    expect(select).toHaveAccessibleDescription("Revisa el tipo");

    rerender(
      <Select
        label="Tipo"
        value=""
        onChange={() => {}}
        options={[{ value: "a", label: "A" }]}
        warning="Revisa el tipo"
        error="Obligatorio"
      />,
    );
    expect(screen.queryByText("Revisa el tipo")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Obligatorio");
  });

  it("calls onFocus and onBlur", () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    render(
      <Select
        label="Tipo"
        value=""
        onChange={() => {}}
        options={[{ value: "a", label: "A" }]}
        onFocus={onFocus}
        onBlur={onBlur}
      />,
    );
    const select = screen.getByLabelText("Tipo");
    fireEvent.focus(select);
    fireEvent.blur(select);
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  test.each([
    [undefined, "md"],
    ["sm", "sm"],
    ["small", "sm"],
    ["large", "lg"],
  ] as const)("size %s renders the %s field", (size, expected) => {
    render(
      <Select
        label="Método"
        value=""
        onChange={() => {}}
        options={options}
        size={size}
      />,
    );

    expect(screen.getByLabelText("Método")).toHaveAttribute(
      "data-size",
      expected,
    );
  });
});

describe("aria-label", () => {
  const opciones = [
    { value: "lunch", label: "Almuerzo" },
    { value: "dinner", label: "Cena" },
  ];

  it("da nombre al select sin etiqueta visible (en una fila)", () => {
    render(
      <Select
        aria-label="Comida del día 2"
        value=""
        onChange={() => {}}
        options={opciones}
      />,
    );
    expect(
      screen.getByRole("combobox", { name: "Comida del día 2" }),
    ).toBeInTheDocument();
  });

  it("con etiqueta visible, manda la etiqueta", () => {
    render(
      <Select
        label="Comida"
        aria-label="otro nombre"
        value=""
        onChange={() => {}}
        options={opciones}
      />,
    );
    expect(
      screen.getByRole("combobox", { name: "Comida" }),
    ).toBeInTheDocument();
  });
});
