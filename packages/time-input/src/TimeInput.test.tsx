import React, { useState } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import TimeInput, { normalizeTime } from "./TimeInput";

function Hora({
  initial = "",
  onValue,
  ...props
}: {
  initial?: string;
  onValue?: (v: string) => void;
} & Partial<React.ComponentProps<typeof TimeInput>>) {
  const [value, setValue] = useState(initial);
  return (
    <TimeInput
      label="Hora"
      value={value}
      onChange={(v) => {
        setValue(v);
        onValue?.(v);
      }}
      {...props}
    />
  );
}

const options = () => screen.queryAllByRole("option").map((o) => o.textContent);

describe("normalizeTime", () => {
  it.each([
    ["8", "08:00"],
    ["08", "08:00"],
    ["830", "08:30"],
    ["0830", "08:30"],
    ["8:30", "08:30"],
    ["8.30", "08:30"],
    ["8h30", "08:30"],
    ["1745", "17:45"],
    [" 17:45 ", "17:45"],
  ])("%s → %s", (text, time) => expect(normalizeTime(text)).toBe(time));

  it.each(["25:00", "8:75", "Several", "", "8:5"])(
    "leaves %j as written",
    (text) => expect(normalizeTime(text)).toBe(text.trim()),
  );
});

describe("TimeInput", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  const type = (text: string) => {
    const input = screen.getByRole("combobox", { name: "Hora" });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: text } });
    act(() => {
      jest.runOnlyPendingTimers();
    });
    return input;
  };

  it("lists the times every step minutes, filtered by what is typed", () => {
    render(<Hora step={30} />);
    type("8");
    expect(options()).toEqual(["08:00", "08:30"]);
    type("1");
    expect(options()).toEqual([
      "01:00",
      "01:30",
      "10:00",
      "10:30",
      "11:00",
      "11:30",
      "12:00",
      "12:30",
      "13:00",
      "13:30",
      "14:00",
      "14:30",
      "15:00",
      "15:30",
      "16:00",
      "16:30",
      "17:00",
      "17:30",
      "18:00",
      "18:30",
      "19:00",
      "19:30",
    ]);
  });

  it("with a whole time, starts the list at its hour", () => {
    render(<Hora step={60} min="06:00" max="10:00" />);
    type("8:30");
    expect(options()).toEqual(["08:00", "09:00", "10:00"]);
  });

  it("chooses a time from the list", () => {
    const onValue = jest.fn();
    render(<Hora onValue={onValue} />);
    type("174");
    fireEvent.click(screen.getByRole("option", { name: "17:45" }));
    expect(onValue).toHaveBeenLastCalledWith("17:45");
  });

  it("normalizes what is typed when leaving the field", () => {
    const onValue = jest.fn();
    render(<Hora onValue={onValue} />);
    const input = type("830");
    fireEvent.blur(input);
    act(() => {
      jest.advanceTimersByTime(250);
    });
    expect(onValue).toHaveBeenLastCalledWith("08:30");
    expect(input).toHaveValue("08:30");
  });

  it("accepts the extra options first, and keeps them as written", () => {
    const onValue = jest.fn();
    render(<Hora extraOptions={["Several"]} step={720} onValue={onValue} />);
    type("");
    expect(options()).toEqual(["Several", "00:00", "12:00"]);
    type("sev");
    fireEvent.click(screen.getByRole("option", { name: "Several" }));
    expect(onValue).toHaveBeenLastCalledWith("Several");
  });

  it("leaves an invalid time for the app to flag", () => {
    const onValue = jest.fn();
    render(<Hora onValue={onValue} error="Use HH:MM" />);
    const input = type("25:00");
    fireEvent.blur(input);
    act(() => {
      jest.advanceTimersByTime(250);
    });
    expect(onValue).toHaveBeenLastCalledWith("25:00");
    expect(screen.getByRole("alert")).toHaveTextContent("Use HH:MM");
  });

  it("empty is empty, not null", () => {
    const onValue = jest.fn();
    render(<Hora initial="08:00" onValue={onValue} />);
    type("");
    expect(onValue).toHaveBeenLastCalledWith("");
  });

  it("works without a visible label, in a table cell", () => {
    render(
      <TimeInput
        aria-label="Hora · día 2, servicio 1"
        value="07:15"
        onChange={() => {}}
        size="sm"
      />,
    );
    expect(
      screen.getByRole("combobox", { name: "Hora · día 2, servicio 1" }),
    ).toHaveValue("07:15");
  });
});
