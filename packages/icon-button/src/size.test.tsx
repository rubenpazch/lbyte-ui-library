import React from "react";
import { render, screen } from "@testing-library/react";
import IconButton from "./IconButton";
import styles from "./IconButton.module.css";

describe("IconButton: sizes", () => {
  it.each([
    ["sm", styles.sizeSmall],
    ["small", styles.sizeSmall],
    [undefined, styles.sizeMedium],
    ["lg", styles.sizeLarge],
    ["large", styles.sizeLarge],
  ] as const)("size=%s", (size, className) => {
    render(<IconButton icon={<span />} aria-label="Quitar" size={size} />);
    expect(screen.getByRole("button", { name: "Quitar" })).toHaveClass(
      className,
    );
  });
});
