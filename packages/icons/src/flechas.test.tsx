import React from "react";
import { render } from "@testing-library/react";
import { ArrowLeftIcon, ArrowRightIcon } from "./index";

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
