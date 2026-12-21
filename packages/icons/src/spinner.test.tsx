import React from "react";
import { render } from "@testing-library/react";
import { SpinnerIcon } from "./index";

// SpinnerIcon giraba con animate-spin y se atenuaba con opacity-25/75 de Tailwind: en las apps sin
// Tailwind quedaba quieto y sólido. Ahora el giro y la opacidad van dentro del propio SVG.
describe("SpinnerIcon", () => {
  it("gira solo, una vuelta por segundo alrededor del centro, sin clases de Tailwind", () => {
    const { container } = render(<SpinnerIcon />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("class")).not.toMatch(/animate-spin|opacity/);
    const giro = svg.querySelector("animateTransform")!;
    expect(giro.getAttribute("type")).toBe("rotate");
    expect(giro.getAttribute("from")).toBe("0 12 12");
    expect(giro.getAttribute("to")).toBe("360 12 12");
    expect(giro.getAttribute("dur")).toBe("1s");
    expect(giro.getAttribute("repeatCount")).toBe("indefinite");
  });

  it("el aro va tenue y el trazo que gira más fuerte", () => {
    const { container } = render(<SpinnerIcon />);
    expect(container.querySelector("circle")!.getAttribute("opacity")).toBe(
      "0.25",
    );
    expect(container.querySelector("path")!.getAttribute("opacity")).toBe(
      "0.75",
    );
  });

  it("mantiene el tamaño y las clases que le pase la app", () => {
    const { container } = render(<SpinnerIcon size="lg" className="mio" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("width")).toBe("24");
    expect(svg.getAttribute("class")).toMatch(/\bmio\b/);
  });
});
