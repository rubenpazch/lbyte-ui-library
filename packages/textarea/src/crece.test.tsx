import React from "react";
import { render, screen } from "@testing-library/react";
import Textarea from "./Textarea";

/**
 * jsdom no mide: se simula el alto del contenido (scrollHeight) y el borde
 * (offsetHeight - clientHeight = 2 px) para ver qué alto pone el componente.
 */
const medidas = (contenido: number) => {
  const proto = HTMLTextAreaElement.prototype;
  jest.spyOn(proto, "scrollHeight", "get").mockReturnValue(contenido);
  jest.spyOn(proto, "offsetHeight", "get").mockReturnValue(102);
  jest.spyOn(proto, "clientHeight", "get").mockReturnValue(100);
};

afterEach(() => jest.restoreAllMocks());

describe("Textarea crece con el texto", () => {
  it("por defecto mide todo el contenido, sin tope ni barra", () => {
    medidas(600);
    render(
      <Textarea
        label="Notas"
        value={"línea\n".repeat(40)}
        onChange={jest.fn()}
      />,
    );
    const area = screen.getByLabelText("Notas");
    // 600 de contenido + 2 de borde: nada queda escondido
    expect(area.style.height).toBe("602px");
    expect(area.className).toMatch(/autoResizeFull/);
  });

  it("vuelve a medir cuando cambia el texto", () => {
    medidas(80);
    const { rerender } = render(
      <Textarea label="Notas" value="corto" onChange={jest.fn()} />,
    );
    expect(screen.getByLabelText("Notas").style.height).toBe("82px");
    medidas(300);
    rerender(
      <Textarea
        label="Notas"
        value={"largo ".repeat(80)}
        onChange={jest.fn()}
      />,
    );
    expect(screen.getByLabelText("Notas").style.height).toBe("302px");
  });

  it("con maxRows se detiene en el tope y deja la barra", () => {
    medidas(600);
    jest.spyOn(window, "getComputedStyle").mockReturnValue({
      lineHeight: "20px",
      paddingTop: "8px",
      paddingBottom: "8px",
    } as CSSStyleDeclaration);
    render(
      <Textarea label="Notas" value="x" onChange={jest.fn()} maxRows={4} />,
    );
    const area = screen.getByLabelText("Notas");
    // 4 filas de 20 + 16 de relleno + 2 de borde
    expect(area.style.height).toBe("98px");
    expect(area.className).toMatch(/autoResize\b/);
    expect(area.className).not.toMatch(/autoResizeFull/);
  });

  it("con autoResize={false} queda el área nativa de alto fijo", () => {
    medidas(600);
    render(
      <Textarea
        label="Notas"
        value="x"
        onChange={jest.fn()}
        autoResize={false}
      />,
    );
    const area = screen.getByLabelText("Notas");
    expect(area.style.height).toBe("");
    expect(area.className).not.toMatch(/autoResize/);
  });
});
