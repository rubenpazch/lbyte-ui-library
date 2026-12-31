import "@testing-library/jest-dom";
import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import CoinsAcceptedIcon from "./CoinsAcceptedIcon";

describe("CoinsAcceptedIcon", () => {
  it("renders with default size", () => {
    const { container } = render(<CoinsAcceptedIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("width", "20");
  });

  it("applies size and className", () => {
    const { container } = render(
      <CoinsAcceptedIcon size="xl" className="propia" />,
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveClass("propia");
  });

  it("uses currentColor fill", () => {
    const { container } = render(<CoinsAcceptedIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("fill", "currentColor");
  });
});
