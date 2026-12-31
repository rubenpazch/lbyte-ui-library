import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import ClinicalNotesIcon from "./ClinicalNotesIcon";

describe("ClinicalNotesIcon", () => {
  it("renders with default size", () => {
    const { container } = render(<ClinicalNotesIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("width", "20");
  });

  it("applies size and className", () => {
    const { container } = render(
      <ClinicalNotesIcon size="xl" className="propia" />,
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveClass("propia");
  });

  it("uses currentColor fill", () => {
    const { container } = render(<ClinicalNotesIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("fill", "currentColor");
  });
});
