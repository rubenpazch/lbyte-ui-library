import React, { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Filters from "./Filters";

function Demo({ initial = { status: "active" } as Record<string, string> }) {
  const [values, setValues] = useState(initial);
  const applied = Object.entries(values).map(([id, value]) => ({
    id,
    label: `${id}: ${value}`,
    onRemove: () => setValues(({ [id]: _removed, ...rest }) => rest),
  }));
  return (
    <Filters
      applied={applied}
      onClearAll={() => setValues({})}
      leading={<input aria-label="Buscar" />}
    >
      <label>
        Estado
        <select
          value={values.status ?? ""}
          onChange={(e) => setValues((v) => ({ ...v, status: e.target.value }))}
        >
          <option value="">Todos</option>
          <option value="active">Activo</option>
        </select>
      </label>
    </Filters>
  );
}

describe("Filters", () => {
  it("la vista muestra solo los filtros aplicados; los campos están en el cajón", () => {
    render(<Demo initial={{ status: "active", room: "twin" }} />);

    expect(screen.getByRole("textbox", { name: "Buscar" })).toBeInTheDocument();
    expect(
      screen.queryByRole("combobox", { name: "Estado" }),
    ).not.toBeInTheDocument();
    const applied = screen.getByRole("group", { name: "Filtros aplicados" });
    expect(within(applied).getByText("status: active")).toBeInTheDocument();
    expect(within(applied).getByText("room: twin")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Filtros (2)" }));
    const drawer = screen.getByRole("dialog", { name: "Filtros" });
    expect(
      within(drawer).getByRole("combobox", { name: "Estado" }),
    ).toHaveValue("active");
    fireEvent.click(within(drawer).getByRole("button", { name: "Listo" }));
    expect(screen.getByRole("button", { name: "Filtros (2)" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("quita un filtro con su chip, o todos de una vez", () => {
    render(<Demo initial={{ status: "active", room: "twin" }} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Quitar filtro: room: twin" }),
    );
    expect(screen.queryByText("room: twin")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Filtros (1)" }),
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Quitar todos los filtros" }),
    );
    expect(
      screen.queryByRole("group", { name: "Filtros aplicados" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Filtros" })).toBeInTheDocument();
  });

  it("el cajón puede abrirse desde afuera (p. ej. desde la URL)", () => {
    const onOpenChange = jest.fn();
    render(
      <Filters
        applied={[]}
        onClearAll={() => undefined}
        open
        onOpenChange={onOpenChange}
        labels={{ title: "Filtrar pasajeros" }}
      >
        <span>campos</span>
      </Filters>,
    );
    const drawer = screen.getByRole("dialog", { name: "Filtrar pasajeros" });
    expect(
      within(drawer).getByRole("button", { name: "Quitar todos los filtros" }),
    ).toBeDisabled();
    fireEvent.click(within(drawer).getByRole("button", { name: "Listo" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

it("trailing va en la misma fila, después del botón Filtros", () => {
  render(
    <Filters
      applied={[]}
      onClearAll={() => {}}
      leading={<input aria-label="Buscar" />}
      trailing={<button>Compacta</button>}
    >
      <span>Campos</span>
    </Filters>,
  );
  const filtros = screen.getByRole("button", { name: "Filtros" });
  const compacta = screen.getByRole("button", { name: "Compacta" });
  expect(filtros.parentElement).toBe(compacta.parentElement?.parentElement);
  expect(
    filtros.compareDocumentPosition(compacta) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});
