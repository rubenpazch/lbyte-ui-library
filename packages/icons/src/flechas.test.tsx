import React from "react";
import { render } from "@testing-library/react";
import { ArrowLeftIcon, ArrowRightIcon, ChevronIcon } from "./index";

// Cada flecha apunta a donde dice su nombre: la punta queda del lado izquierdo o del derecho
// del cuadro de 20 (estaban cambiadas hasta esta versión).
const punta = (svg: Element) => {
  const d = svg.querySelector("path")!.getAttribute("d")!;
  const xs = [...d.matchAll(/[ML]([\d.]+)[ ,]/g)].map((m) => Number(m[1]));
  return xs;
};

it("ArrowLeftIcon apunta a la izquierda y ArrowRightIcon a la derecha", () => {
  const { container: izq } = render(<ArrowLeftIcon />);
  const { container: der } = render(<ArrowRightIcon />);
  const dIzq = izq.querySelector("path")!.getAttribute("d")!;
  const dDer = der.querySelector("path")!.getAttribute("d")!;
  // La línea de la flecha va hacia la punta: H4 (izquierda) o h11.586 hasta x≈16 (derecha)
  expect(dIzq).toMatch(/H16a1 1 0 110 2H4\.414/);
  expect(dDer).toMatch(/H4a1 1 0 110-2h11\.586/);
  expect(punta(izq.querySelector("svg")!)[0]).toBeLessThan(10);
  expect(punta(der.querySelector("svg")!)[0]).toBeGreaterThan(10);
});

// ChevronIcon gira dentro del propio SVG: con clases de Tailwind (rotate-90…) solo giraba en las
// apps que las generaban, y en las demás todas las flechas quedaban hacia abajo.
describe("ChevronIcon", () => {
  /** Hacia dónde queda la punta (12,15) respecto del centro (12,12), con el giro ya aplicado. */
  const apuntaA = (svg: Element) => {
    const path = svg.querySelector("path")!;
    expect(path.getAttribute("d")).toBe("M6 9l6 6 6-6");
    const giro = path.getAttribute("transform");
    const grados = giro
      ? Number(giro.match(/^rotate\((-?\d+) 12 12\)$/)![1])
      : 0;
    const rad = (grados * Math.PI) / 180;
    const x = Math.round(-3 * Math.sin(rad));
    const y = Math.round(3 * Math.cos(rad));
    if (x !== 0) return x < 0 ? "left" : "right";
    return y < 0 ? "up" : "down";
  };

  it.each(["up", "down", "left", "right"] as const)(
    "direction=%s apunta hacia ese lado sin depender de clases CSS",
    (direction) => {
      const { container } = render(<ChevronIcon direction={direction} />);
      const svg = container.querySelector("svg")!;
      expect(apuntaA(svg)).toBe(direction);
      expect(svg.getAttribute("class")).not.toMatch(/rotate/);
    },
  );

  it("sin direction apunta hacia abajo y conserva la className recibida", () => {
    const { container } = render(<ChevronIcon className="propia" />);
    const svg = container.querySelector("svg")!;
    expect(apuntaA(svg)).toBe("down");
    expect(svg).toHaveClass("propia");
  });
});
