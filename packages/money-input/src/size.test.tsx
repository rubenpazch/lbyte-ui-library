import React from "react";
import { render } from "@testing-library/react";
import MoneyInput from "./MoneyInput";
import styles from "./MoneyInput.module.css";

describe("MoneyInput: size", () => {
  it.each([
    [undefined, "md", undefined],
    ["sm", "sm", styles.sizeSm],
    ["small", "sm", styles.sizeSm],
    ["lg", "lg", styles.sizeLg],
  ] as const)("size=%s → data-size %s", (size, expected, className) => {
    const { container } = render(
      <MoneyInput label="Monto" value={10} onChange={() => {}} size={size} />,
    );
    const field = container.firstChild as HTMLElement;
    expect(field).toHaveAttribute("data-size", expected);
    if (className) expect(field).toHaveClass(className);
    else expect(field).not.toHaveClass(styles.sizeSm);
  });
});
