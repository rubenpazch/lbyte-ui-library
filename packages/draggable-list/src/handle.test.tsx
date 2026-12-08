import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import DraggableList from "./DraggableList";

const servicios = [
  { id: 1, nombre: "Traslado aeropuerto - hotel" },
  { id: 2, nombre: "Visita a Pisac" },
];

function Lista({ handle = true }: { handle?: boolean }) {
  return (
    <DraggableList
      items={servicios}
      onReorder={() => {}}
      getItemId={(s) => s.id}
      getItemLabel={(s) => s.nombre}
      handle={handle}
      renderItem={(s) => (
        <input aria-label={s.nombre} defaultValue={s.nombre} />
      )}
    />
  );
}

describe("DraggableList with a handle", () => {
  it("gives each item a handle named after it", () => {
    render(<Lista />);
    expect(
      screen.getByRole("button", { name: "Mover «Visita a Pisac»" }),
    ).toBeInTheDocument();
  });

  it("only the handle moves the item: the item itself is not a drag control", () => {
    render(<Lista />);
    const item = screen.getByTestId("draggable-item-1");
    expect(item).not.toHaveAttribute("role", "button");
    expect(item).not.toHaveAttribute("tabindex");
    expect(screen.getByTestId("draggable-handle-1")).toHaveAttribute(
      "aria-roledescription",
    );
  });

  it("typing a space in a field of the item does not start a drag", () => {
    render(<Lista />);
    const input = screen.getByRole("textbox", { name: "Visita a Pisac" });
    fireEvent.keyDown(input, { key: " ", code: "Space" });
    expect(screen.getByTestId("draggable-item-2")).not.toHaveStyle({
      opacity: "0.5",
    });
  });

  it("without handle, the whole item is the control, as before", () => {
    render(<Lista handle={false} />);
    expect(screen.getByTestId("draggable-item-1")).toHaveAttribute(
      "role",
      "button",
    );
    expect(screen.queryByTestId("draggable-handle-1")).not.toBeInTheDocument();
  });
});
