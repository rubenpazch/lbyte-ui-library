import React from "react";
import { render, screen } from "@testing-library/react";
import CodeParts, { type CodePart } from "./CodeParts";

// Un código de producto inventado, por partes
const partes: CodePart[] = [
  { text: "XX-", tone: "muted" },
  { text: "9D", tone: "red" },
  { text: "TST", tone: "blue" },
  { text: "W", tone: "emerald" },
  { text: "-30", tone: "plain" },
];

it("se lee como el código completo, con cada parte en su color", () => {
  render(<CodeParts parts={partes} data-testid="codigo" />);
  expect(screen.getByTestId("codigo")).toHaveTextContent(/^XX-9DTSTW-30$/);
  expect(screen.getByText("TST")).toHaveAttribute("data-tone", "blue");
  expect(screen.getByText("TST")).toHaveClass("blue");
});

it("pasa la ref y los atributos, para ir dentro de un Tooltip", () => {
  const ref = React.createRef<HTMLSpanElement>();
  render(
    <CodeParts
      ref={ref}
      parts={partes}
      tabIndex={0}
      aria-describedby="ayuda"
    />,
  );
  expect(ref.current).toHaveAttribute("tabindex", "0");
  expect(ref.current).toHaveAttribute("aria-describedby", "ayuda");
});
