import React, { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PhoneInput, {
  formatPhone,
  isValidPhone,
  phoneDigits,
  PHONE_COUNTRIES,
  type PhoneInputProps,
} from "./PhoneInput";

/** Campo controlado, como lo usa un formulario. */
const Campo = (
  props: Partial<PhoneInputProps> & { inicial?: string; pais?: string },
) => {
  const [valor, setValor] = useState(props.inicial ?? "");
  const [pais, setPais] = useState(props.pais ?? "PE");
  return (
    <PhoneInput
      {...props}
      value={valor}
      country={pais}
      onChange={(v) => {
        setValor(v);
        props.onChange?.(v);
      }}
      onCountryChange={(c) => {
        setPais(c);
        props.onCountryChange?.(c);
      }}
    />
  );
};

describe("formatPhone / isValidPhone", () => {
  it("applies each country's mask and cuts extra digits", () => {
    expect(formatPhone("912345678", "PE")).toBe("912 345 678");
    expect(formatPhone("9123456789999", "PE")).toBe("912 345 678");
    expect(formatPhone("9123", "PE")).toBe("912 3");
    expect(formatPhone("2015550123", "US")).toBe("(201) 555-0123");
    expect(formatPhone("11999998888", "BR")).toBe("(11) 99999 8888");
    expect(formatPhone("912345678", "CL")).toBe("9 1234 5678");
    expect(formatPhone("", "PE")).toBe("");
  });

  it("falls back to the first country for an unknown code", () => {
    expect(formatPhone("912345678", "XX")).toBe("912 345 678");
  });

  it("validates the exact number of digits", () => {
    expect(isValidPhone("912 345 678", "PE")).toBe(true);
    expect(isValidPhone("912 345 67", "PE")).toBe(false);
    expect(isValidPhone("(201) 555-0123", "US")).toBe(true);
    expect(phoneDigits("(201) 555-0123")).toBe("2015550123");
  });

  it("lists Peru first", () => {
    expect(PHONE_COUNTRIES[0]).toMatchObject({ code: "PE", dialCode: "+51" });
  });
});

describe("PhoneInput", () => {
  it("labels the country selector and the number", () => {
    render(<Campo label="Teléfono" required />);
    expect(screen.getByLabelText("País")).toHaveValue("PE");
    const numero = screen.getByLabelText(/Teléfono/);
    expect(numero).toHaveAttribute("type", "tel");
    expect(numero).toBeRequired();
    expect(screen.getByText("9 dígitos")).toBeInTheDocument();
  });

  it("formats while typing and shows the international number when valid", async () => {
    const onChange = jest.fn();
    render(<Campo onChange={onChange} />);
    await userEvent.type(screen.getByLabelText(/Teléfono/), "912345678");
    expect(screen.getByLabelText(/Teléfono/)).toHaveValue("912 345 678");
    expect(onChange).toHaveBeenLastCalledWith("912 345 678");
    expect(screen.getByText("+51 912 345 678")).toBeInTheDocument();
  });

  it("ignores letters", async () => {
    render(<Campo />);
    await userEvent.type(screen.getByLabelText(/Teléfono/), "9a1b2");
    expect(screen.getByLabelText(/Teléfono/)).toHaveValue("912");
  });

  it("shows the format error while incomplete", () => {
    render(<Campo inicial="912 345" />);
    expect(
      screen.getByText("Número no válido para Perú: deben ser 9 dígitos"),
    ).toBeInTheDocument();
    expect(screen.queryByText(/^\+51/)).not.toBeInTheDocument();
  });

  it("an external error wins over the format error", () => {
    render(<Campo inicial="912" error="El teléfono es obligatorio" />);
    expect(screen.getByText("El teléfono es obligatorio")).toBeInTheDocument();
    expect(screen.queryByText(/Número no válido/)).not.toBeInTheDocument();
  });

  it("re-formats the same digits when the country changes", async () => {
    const onCountryChange = jest.fn();
    render(
      <Campo
        inicial="201 555 0123"
        pais="MX"
        onCountryChange={onCountryChange}
      />,
    );
    await userEvent.selectOptions(screen.getByLabelText("País"), "US");
    expect(onCountryChange).toHaveBeenCalledWith("US");
    expect(screen.getByLabelText(/Teléfono/)).toHaveValue("(201) 555-0123");
    expect(screen.getByText("+1 (201) 555-0123")).toBeInTheDocument();
  });

  it("accepts a custom country list and labels", () => {
    render(
      <Campo
        countries={[
          {
            code: "PE",
            name: "Peru",
            dialCode: "+51",
            digits: 9,
            mask: "### ### ###",
          },
        ]}
        labels={{ country: "Country", digitsHint: "{digits} digits" }}
      />,
    );
    expect(screen.getByLabelText("Country")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByText("9 digits")).toBeInTheDocument();
  });

  it("can hide the international number", () => {
    render(<Campo inicial="912 345 678" showInternational={false} />);
    expect(screen.queryByText("+51 912 345 678")).not.toBeInTheDocument();
  });
});
