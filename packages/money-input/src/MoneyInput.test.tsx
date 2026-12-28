import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import MoneyInput, { formatMoney } from "./MoneyInput";

describe("formatMoney", () => {
  it("formatea soles y dólares como en Perú", () => {
    expect(formatMoney(1250.5, "PEN")).toBe("S/ 1,250.50");
    expect(formatMoney(8, "USD")).toBe("US$ 8.00");
    expect(formatMoney(null)).toBe("");
  });
});

describe("MoneyInput", () => {
  it("devuelve un número al escribir con punto o coma decimal", () => {
    const onChange = jest.fn();
    render(<MoneyInput label="Monto" value={null} onChange={onChange} />);
    const input = screen.getByLabelText("Monto");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "1250,5" } });
    expect(onChange).toHaveBeenLastCalledWith(1250.5);
    fireEvent.change(input, { target: { value: "1,250.75" } });
    expect(onChange).toHaveBeenLastCalledWith(1250.75);
  });

  it("al enfocar selecciona el monto: lo que se escribe lo reemplaza", () => {
    render(<MoneyInput label="Monto" value={70} onChange={jest.fn()} />);
    const input = screen.getByLabelText<HTMLInputElement>("Monto");
    fireEvent.focus(input);
    expect(input).toHaveValue("70");
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 2]);
  });

  it("al salir muestra el formato con miles", () => {
    const Demo = () => {
      const [v, setV] = React.useState<number | null>(null);
      return <MoneyInput label="Monto" value={v} onChange={setV} />;
    };
    render(<Demo />);
    const input = screen.getByLabelText("Monto");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "1250.5" } });
    fireEvent.blur(input);
    expect(input).toHaveValue("1,250.50");
  });

  it("no permite negativos por defecto y respeta max", () => {
    const onChange = jest.fn();
    render(
      <MoneyInput label="Monto" value={null} onChange={onChange} max={100} />,
    );
    const input = screen.getByLabelText("Monto");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "-500" } });
    fireEvent.blur(input);
    expect(onChange).toHaveBeenLastCalledWith(100);
  });

  it("vacío devuelve null y asocia el error", () => {
    const onChange = jest.fn();
    render(
      <MoneyInput
        label="Monto"
        value={5}
        onChange={onChange}
        error="Requerido"
      />,
    );
    const input = screen.getByLabelText("Monto");
    expect(input).toHaveAccessibleDescription("Requerido");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "" } });
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});

describe("clampOnBlur={false}", () => {
  const Campo = (props: { min?: number; max?: number }) => {
    const [v, setV] = React.useState<number | null>(null);
    return (
      <>
        <MoneyInput
          label="Adelanto"
          value={v}
          onChange={setV}
          clampOnBlur={false}
          {...props}
        />
        <output>{String(v)}</output>
      </>
    );
  };
  const escribir = (texto: string) => {
    const input = screen.getByLabelText("Adelanto");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: texto } });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    fireEvent.blur(input);
    return input;
  };

  it("conserva el monto fuera de rango y avisa el límite", () => {
    render(<Campo max={1370} />);
    const input = escribir("7000");
    expect(input).toHaveValue("7,000.00");
    expect(screen.getByRole("status")).toHaveTextContent("7000");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "El valor debe estar entre 0.00 y 1,370.00.",
    );
  });

  it("no avisa dentro del rango", () => {
    render(<Campo max={370} />);
    escribir("70");
    expect(screen.getByRole("status")).toHaveTextContent("70");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("al ajustar al límite", () => {
  const Campo = (props: { min?: number; max?: number }) => {
    const [v, setV] = React.useState<number | null>(null);
    return <MoneyInput label="Monto" value={v} onChange={setV} {...props} />;
  };
  const escribir = (value: string) => {
    const input = screen.getByLabelText("Monto");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value } });
    fireEvent.blur(input);
    return input;
  };

  it("dice qué se escribió y a cuánto se cambió, hasta que se corrige", () => {
    render(<Campo max={100} />);
    const input = escribir("5000");
    expect(input).toHaveValue("100.00");
    expect(screen.getByRole("status")).toHaveTextContent(
      "5,000.00 está fuera del límite: se cambió a 100.00.",
    );
    expect(input).toHaveAccessibleDescription(/fuera del límite/);
    escribir("80");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
