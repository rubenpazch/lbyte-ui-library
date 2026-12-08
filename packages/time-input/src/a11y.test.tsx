import React from "react";
import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";

expect.extend(toHaveNoViolations);
import TimeInput from "./TimeInput";

it("has no accessibility violations", async () => {
  const { container } = render(
    <TimeInput label="Hora" value="08:30" onChange={() => {}} />,
  );
  expect(await axe(container)).toHaveNoViolations();
});
