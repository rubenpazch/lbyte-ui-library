import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Autocomplete from "./Autocomplete";
import styles from "./Autocomplete.module.css";

const servicios = [
  {
    value: "Lima Airport - Hotel Transfer",
    label: "Lima Airport - Hotel Transfer",
  },
  { value: "Visit to Pisac", label: "Visit to Pisac" },
];

function Celda() {
  const [v, setV] = useState<string | number | null>("");
  return (
    <Autocomplete
      aria-label="Servicio · día 1, servicio 1"
      freeSolo
      size="sm"
      value={v}
      onChange={setV}
      options={servicios}
    />
  );
}

describe("Autocomplete: size and aria-label", () => {
  it.each([
    [undefined, "md"],
    ["sm", "sm"],
    ["small", "sm"],
    ["lg", "lg"],
  ] as const)("size=%s → data-size %s", (size, expected) => {
    const { container } = render(
      <Autocomplete
        label="Hotel"
        value={null}
        onChange={() => {}}
        options={servicios}
        size={size}
      />,
    );
    expect(container.firstChild).toHaveAttribute("data-size", expected);
  });

  it("puts the size class on the field", () => {
    const { container } = render(
      <Autocomplete
        label="Hotel"
        value={null}
        onChange={() => {}}
        options={servicios}
        size="sm"
      />,
    );
    expect(container.firstChild).toHaveClass(styles.sizeSm);
  });

  it("names the combobox with aria-label when there is no visible label", () => {
    render(<Celda />);
    expect(
      screen.getByRole("combobox", { name: "Servicio · día 1, servicio 1" }),
    ).toBeInTheDocument();
  });

  it("the visible label wins over aria-label", () => {
    render(
      <Autocomplete
        label="Hotel"
        aria-label="Otro"
        value={null}
        onChange={() => {}}
        options={servicios}
      />,
    );
    expect(screen.getByRole("combobox", { name: "Hotel" })).toBeInTheDocument();
  });

  it("free text: suggests while typing and opens no empty list", () => {
    render(<Celda />);
    const input = screen.getByRole("combobox");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "pisac" } });
    expect(
      screen.getByRole("option", { name: /Visit to Pisac/ }),
    ).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-expanded", "true");

    fireEvent.change(input, { target: { value: "Cooking demo" } });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(input).toHaveAttribute("aria-expanded", "false");
    expect(input).toHaveValue("Cooking demo");
  });
});
