import React, { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DateInput, { type DateInputProps } from "./DateInput";

function Campo({
  inicial = "2026-11-10",
  ...props
}: Partial<DateInputProps> & { inicial?: string }) {
  const [v, setV] = useState(inicial);
  return (
    <>
      <DateInput label="Fecha" value={v} onChange={setV} {...props} />
      <output data-testid="valor">{v}</output>
    </>
  );
}
const valor = () => screen.getByTestId("valor").textContent;
const campo = () => screen.getByRole("combobox");
const escribir = (value: string) => {
  fireEvent.change(campo(), { target: { value } });
  fireEvent.blur(campo());
};
const boton = (name: string | RegExp) =>
  within(screen.getByRole("dialog")).getByRole("button", { name });

describe("lo que se escribe y lo que se guarda coinciden", () => {
  it("borrar el texto borra la fecha", () => {
    render(<Campo />);
    escribir("");
    expect(valor()).toBe("");
    expect(campo()).toHaveValue("");
  });

  it("si no es una fecha, vuelve la anterior y lo dice", () => {
    render(<Campo />);
    escribir("31/02/2026");
    expect(campo()).toHaveValue("10/11/2026");
    expect(valor()).toBe("2026-11-10");
    expect(campo()).toHaveAccessibleDescription(
      "«31/02/2026» no es una fecha válida.",
    );
    escribir("12/11/2026");
    expect(campo()).not.toHaveAccessibleDescription();
    expect(valor()).toBe("2026-11-12");
  });

  it("fuera de los límites vuelve la anterior y dice el límite", () => {
    render(<Campo minDate="2026-11-01" maxDate="2026-11-30" />);
    escribir("05/12/2026");
    expect(campo()).toHaveValue("10/11/2026");
    expect(
      screen.getByText(
        "05/12/2026 no se puede elegir: debe estar entre 01/11/2026 y 30/11/2026.",
      ),
    ).toBeInTheDocument();
  });

  it("con un solo límite nombra ese", () => {
    const { rerender } = render(<Campo maxDate="2026-11-30" />);
    escribir("05/12/2026");
    expect(screen.getByText(/la última fecha es 30\/11\/2026/)).toBeVisible();
    rerender(<Campo minDate="2026-11-01" />);
    escribir("05/10/2026");
    expect(screen.getByText(/la primera fecha es 01\/11\/2026/)).toBeVisible();
  });

  it("el error de la app va primero", () => {
    render(<Campo error="Falta la fecha" />);
    escribir("hola");
    expect(campo()).toHaveAccessibleDescription("Falta la fecha");
  });
});

describe("saltar de año y de mes", () => {
  it("llega a una fecha de nacimiento en pocos pasos y el foco no se pierde", () => {
    render(<Campo />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir calendario" }));
    fireEvent.click(boton(/^noviembre de 2026: elegir año y mes$/));
    expect(boton("2026")).toHaveFocus();
    fireEvent.click(boton("Años anteriores"));
    fireEvent.click(boton("Años anteriores"));
    fireEvent.click(boton("1985"));
    expect(boton("noviembre de 1985")).toHaveFocus();
    fireEvent.click(boton("marzo de 1985"));
    expect(document.activeElement).toBe(boton("01/03/1985"));
    fireEvent.click(boton("20/03/1985"));
    expect(valor()).toBe("1985-03-20");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("en los meses las flechas cambian de año", () => {
    render(<Campo />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir calendario" }));
    fireEvent.click(boton(/elegir año y mes/));
    fireEvent.click(boton("2026"));
    fireEvent.click(boton("Año anterior"));
    expect(boton("noviembre de 2025")).toBeEnabled();
  });

  it("no ofrece años ni meses fuera de los límites", () => {
    render(<Campo minDate="2025-06-15" maxDate="2026-11-30" />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir calendario" }));
    fireEvent.click(boton(/elegir año y mes/));
    expect(boton("2024")).toBeDisabled();
    expect(boton("2027")).toBeDisabled();
    fireEvent.click(boton("2025"));
    expect(boton("mayo de 2025")).toBeDisabled();
    expect(boton("junio de 2025")).toBeEnabled();
  });

  it("al volver a abrir empieza por los días", () => {
    render(<Campo />);
    const abrir = screen.getByRole("button", { name: "Abrir calendario" });
    fireEvent.click(abrir);
    fireEvent.click(boton(/elegir año y mes/));
    fireEvent.click(abrir);
    fireEvent.click(abrir);
    expect(boton("10/11/2026")).toBeInTheDocument();
  });

  it("vacío abre en un mes que se puede elegir", () => {
    render(<Campo inicial="" maxDate="2008-05-20" />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir calendario" }));
    expect(boton("20/05/2008")).toBeEnabled();
  });
});

it("readOnly muestra la fecha y no abre el calendario", () => {
  render(<Campo readOnly />);
  expect(campo()).toHaveAttribute("readonly");
  fireEvent.click(campo());
  fireEvent.focus(campo());
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("un clic en el campo abre el calendario y lo deja abierto; el icono lo cierra", async () => {
  render(<Campo />);
  await userEvent.click(campo());
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  await userEvent.click(campo());
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  await userEvent.click(
    screen.getByRole("button", { name: "Abrir calendario" }),
  );
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
