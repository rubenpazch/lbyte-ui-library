import { useState } from "react";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import Autocomplete from "./Autocomplete";

const options = Array.from({ length: 20 }, (_, i) => ({
  value: i,
  label: `Servicio ${i}`,
}));

const Campo = (props: { position?: "top" | "bottom"; maxHeight?: string }) => {
  const [value, setValue] = useState<string | number | null>(null);
  return (
    <div data-testid="marco" style={{ overflow: "auto" }}>
      <Autocomplete
        label="Servicio"
        options={options}
        value={value}
        onChange={setValue}
        {...props}
      />
    </div>
  );
};

const rect = (top: number, height: number, left = 40, width = 200) =>
  ({
    top,
    height,
    left,
    width,
    bottom: top + height,
    right: left + width,
    x: left,
    y: top,
  }) as DOMRect;

/** jsdom no mide: el campo en `fieldTop`, la lista de `listHeight` y el marco que se desplaza. */
const medir = (sizes: {
  fieldTop: number;
  listHeight: number;
  frame?: DOMRect;
}) => {
  jest
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLElement) {
      if (this.dataset.testid === "marco") return sizes.frame ?? rect(0, 768);
      return rect(sizes.fieldTop, 40);
    });
  jest
    .spyOn(HTMLElement.prototype, "offsetHeight", "get")
    .mockImplementation(() => sizes.listHeight);
};

const abrir = () => {
  fireEvent.focus(screen.getByRole("combobox"));
  return screen.getByTestId("autocomplete-dropdown");
};

afterEach(() => {
  jest.restoreAllMocks();
  delete (HTMLElement.prototype as Partial<HTMLElement>).showPopover;
});

describe("Autocomplete: dónde se abre la lista", () => {
  // Pantalla de jsdom: 1024 × 768
  it("se abre bajo el campo, con su mismo ancho", () => {
    medir({ fieldTop: 100, listHeight: 300 });
    render(<Campo />);
    expect(abrir()).toHaveStyle({ top: "144px", left: "40px", width: "200px" });
  });

  it("se abre hacia arriba cuando abajo no cabe", () => {
    medir({ fieldTop: 600, listHeight: 300 });
    render(<Campo />);
    const list = abrir();
    expect(list.dataset.side).toBe("top");
    expect(list).toHaveStyle({ top: "296px" });
  });

  it("con position top se abre arriba, salvo que solo quepa abajo", () => {
    medir({ fieldTop: 400, listHeight: 300 });
    const { unmount } = render(<Campo position="top" />);
    expect(abrir().dataset.side).toBe("top");
    unmount();

    jest.restoreAllMocks();
    medir({ fieldTop: 50, listHeight: 300 });
    render(<Campo position="top" />);
    expect(abrir().dataset.side).toBe("bottom");
  });

  it("si no cabe en ningún lado, se achica a lo que hay", () => {
    medir({ fieldTop: 350, listHeight: 600 });
    render(<Campo maxHeight="600px" />);
    expect(abrir()).toHaveStyle({ maxHeight: "366px" });
  });

  it("usa la capa superior del navegador y sigue dentro de su contenedor", () => {
    const showPopover = jest.fn();
    HTMLElement.prototype.showPopover = showPopover;
    render(<Campo />);
    const list = abrir();
    expect(list).toHaveAttribute("popover", "manual");
    expect(showPopover).toHaveBeenCalledTimes(1);
    // Un diálogo aria-modal oculta a los lectores de pantalla lo que queda fuera de él
    expect(screen.getByTestId("marco")).toContainElement(list);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } });
    expect(showPopover).toHaveBeenCalledTimes(1);
  });
});

describe("Autocomplete: al desplazar lo que lo contiene", () => {
  it("la lista sigue al campo, y se cierra cuando deja de verse", () => {
    const sizes = { fieldTop: 100, listHeight: 200, frame: rect(50, 400) };
    medir(sizes);
    render(<Campo />);
    const list = abrir();

    sizes.fieldTop = 70;
    fireEvent.scroll(screen.getByTestId("marco"));
    expect(list).toHaveStyle({ top: "114px" });

    sizes.fieldTop = 0;
    act(() => {
      fireEvent.scroll(screen.getByTestId("marco"));
    });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("sigue al campo aunque lo mueva otra cosa, sin desplazamiento", async () => {
    const sizes = { fieldTop: 100, listHeight: 200 };
    medir(sizes);
    render(<Campo />);
    const list = abrir();
    await new Promise((done) => setTimeout(done, 50));
    sizes.fieldTop = 160;
    await waitFor(() => expect(list).toHaveStyle({ top: "204px" }));
  });

  it("desplazar la propia lista no la mueve ni la cierra", () => {
    medir({ fieldTop: 100, listHeight: 200 });
    render(<Campo />);
    const list = abrir();
    fireEvent.scroll(screen.getByRole("listbox"));
    expect(list).toBeInTheDocument();
  });
});

describe("Autocomplete dentro de un Modal o Drawer", () => {
  it("Escape cierra la lista y solo después llega a la ventana", () => {
    const onEscape = jest.fn();
    const listener = (e: KeyboardEvent) => e.key === "Escape" && onEscape();
    document.addEventListener("keydown", listener);
    render(<Campo />);
    const input = screen.getByRole("combobox");
    abrir();

    fireEvent.keyDown(input, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(onEscape).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: "Escape" });
    expect(onEscape).toHaveBeenCalledTimes(1);
    document.removeEventListener("keydown", listener);
  });

  it("presionar en la lista no le quita el foco al campo", () => {
    render(<Campo />);
    const list = abrir();
    expect(fireEvent.mouseDown(list)).toBe(false);
  });
});
