import React from "react";
import { render } from "@testing-library/react";
import DateInput from "./DateInput";
import styles from "./DateInput.module.css";

describe("DateInput: size", () => {
  it.each([
    [undefined, "md", undefined],
    ["sm", "sm", styles.sizeSm],
    ["small", "sm", styles.sizeSm],
    ["lg", "lg", styles.sizeLg],
  ] as const)("size=%s → data-size %s", (size, expected, className) => {
    const { container } = render(
      <DateInput
        label="Fecha"
        value="2027-01-05"
        onChange={() => {}}
        size={size}
      />,
    );
    const field = container.firstChild as HTMLElement;
    expect(field).toHaveAttribute("data-size", expected);
    if (className) expect(field).toHaveClass(className);
    else expect(field).not.toHaveClass(styles.sizeSm);
  });
});
