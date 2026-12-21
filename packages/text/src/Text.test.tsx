import React from "react";
import { render, screen } from "@testing-library/react";
import Text, { Heading, VisuallyHidden } from "./index";

describe("Text", () => {
  it("es un párrafo sin estilos propios si no recibe props", () => {
    render(<Text>Hola</Text>);
    const el = screen.getByText("Hola");
    expect(el.tagName).toBe("P");
    expect(el.className).toBe("text");
  });

  it("aplica tamaño, peso, color y alineación", () => {
    render(
      <Text size="sm" weight="semibold" tone="muted" align="center">
        Detalle
      </Text>,
    );
    expect(screen.getByText("Detalle")).toHaveClass(
      "size-sm",
      "weight-semibold",
      "tone-muted",
      "align-center",
    );
  });

  it("acepta tamaños por punto de quiebre", () => {
    render(<Text size={{ base: "lg", md: "2xl" }}>Total</Text>);
    expect(screen.getByText("Total")).toHaveClass("size-lg", "md-size-2xl");
  });

  it("renderiza otra etiqueta y pasa los atributos", () => {
    render(
      <Text as="label" htmlFor="dni" data-testid="rotulo" caps>
        DNI
      </Text>,
    );
    const el = screen.getByTestId("rotulo");
    expect(el.tagName).toBe("LABEL");
    expect(el).toHaveAttribute("for", "dni");
    expect(el).toHaveClass("caps");
  });

  it("corta en líneas con lineClamp", () => {
    render(<Text lineClamp={2}>Largo</Text>);
    const el = screen.getByText("Largo");
    expect(el).toHaveClass("clamp");
    expect(el.style.getPropertyValue("--lb-text-clamp")).toBe("2");
  });

  it("tone inherit no agrega color", () => {
    render(<Text tone="inherit">Igual</Text>);
    expect(screen.getByText("Igual").className).not.toMatch(/tone-/);
  });
});

describe("Heading", () => {
  it("usa el nivel como etiqueta y su tamaño por defecto", () => {
    render(<Heading level={1}>Pacientes</Heading>);
    const h = screen.getByRole("heading", { level: 1, name: "Pacientes" });
    expect(h).toHaveClass(
      "heading",
      "size-3xl",
      "weight-semibold",
      "tone-default",
    );
  });

  it("el tamaño y el peso se pueden cambiar", () => {
    render(
      <Heading level={3} size="lg" weight="bold" tone="inherit">
        Ojo derecho
      </Heading>,
    );
    const h = screen.getByRole("heading", { level: 3 });
    expect(h).toHaveClass("size-lg", "weight-bold");
    expect(h.className).not.toMatch(/tone-/);
  });

  it("con as renderiza otra etiqueta con aspecto de título", () => {
    render(
      <Heading as="legend" level={4}>
        Datos
      </Heading>,
    );
    expect(screen.getByText("Datos").tagName).toBe("LEGEND");
  });
});

describe("VisuallyHidden", () => {
  it("se lee pero lleva la clase que lo oculta", () => {
    render(
      <button>
        ✕<VisuallyHidden>Cerrar</VisuallyHidden>
      </button>,
    );
    expect(screen.getByRole("button", { name: /Cerrar/ })).toBeInTheDocument();
    expect(screen.getByText("Cerrar")).toHaveClass("visuallyHidden");
  });
});
