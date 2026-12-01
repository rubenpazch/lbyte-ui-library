import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Drawer from "@rubenpazch/drawer";
import Menu from "./Menu";

const items = (fns: Record<string, jest.Mock>) => [
  { label: "Editar", onSelect: fns.editar },
  { label: "Duplicar", onSelect: fns.duplicar, disabled: true },
  { label: "Eliminar", onSelect: fns.eliminar, danger: true },
];

describe("Menu", () => {
  it("abre un role=menu desde el botón por defecto", () => {
    render(
      <Menu
        items={items({
          editar: jest.fn(),
          duplicar: jest.fn(),
          eliminar: jest.fn(),
        })}
      />,
    );
    const btn = screen.getByRole("button", { name: "Más opciones" });
    expect(btn).toHaveAttribute("aria-haspopup", "menu");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("menuitem")).toHaveLength(3);
  });

  it("elige una opción y se cierra; las deshabilitadas no hacen nada", () => {
    const fns = { editar: jest.fn(), duplicar: jest.fn(), eliminar: jest.fn() };
    render(<Menu items={items(fns)} />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Duplicar" }));
    expect(fns.duplicar).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("menuitem", { name: "Eliminar" }));
    expect(fns.eliminar).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("flechas saltan las deshabilitadas y Escape cierra devolviendo el foco", () => {
    render(
      <Menu
        items={items({
          editar: jest.fn(),
          duplicar: jest.fn(),
          eliminar: jest.fn(),
        })}
      />,
    );
    const btn = screen.getByRole("button", { name: "Más opciones" });
    fireEvent.click(btn);
    const editar = screen.getByRole("menuitem", { name: "Editar" });
    editar.focus();
    fireEvent.keyDown(editar, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Eliminar" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(btn).toHaveFocus();
  });
});

type Rect = { top: number; left: number; width: number; height: number };

// jsdom no calcula el layout: se simulan los rectángulos del botón y del panel.
const mockRects = (trigger: Rect, panel = { width: 180, height: 120 }) => {
  const current = { trigger };
  jest
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLElement) {
      const r =
        this.getAttribute("role") === "menu"
          ? { top: 0, left: 0, ...panel }
          : current.trigger;
      const rect = {
        ...r,
        x: r.left,
        y: r.top,
        right: r.left + r.width,
        bottom: r.top + r.height,
      };
      return { ...rect, toJSON: () => rect } as DOMRect;
    });
  return current;
};

const opciones = () => [
  { label: "Editar", onSelect: jest.fn() },
  { label: "Duplicar", onSelect: jest.fn(), disabled: true },
  { label: "Eliminar", onSelect: jest.fn(), danger: true },
];

describe("Menu: panel en un portal con posición inteligente", () => {
  afterEach(() => jest.restoreAllMocks());

  it("se abre en body, fuera de una tarjeta con overflow hidden, y sigue enlazado al botón", () => {
    render(
      <div data-testid="tarjeta" style={{ overflow: "hidden" }}>
        <Menu items={opciones()} />
      </div>,
    );
    const btn = screen.getByRole("button", { name: "Más opciones" });
    fireEvent.click(btn);
    const menu = screen.getByRole("menu");
    expect(screen.getByTestId("tarjeta")).not.toContainElement(menu);
    expect(menu.parentElement).toBe(document.body);
    expect(btn).toHaveAttribute("aria-controls", menu.id);
  });

  it("con el panel en body funcionan las flechas, el clic dentro, Escape y el clic fuera", async () => {
    render(
      <div data-testid="tarjeta" style={{ overflow: "hidden" }}>
        <Menu items={opciones()} />
        <button type="button">fuera</button>
      </div>,
    );
    const btn = screen.getByRole("button", { name: "Más opciones" });
    fireEvent.keyDown(btn, { key: "ArrowUp" });
    const eliminar = screen.getByRole("menuitem", { name: "Eliminar" });
    expect(screen.getByTestId("tarjeta")).not.toContainElement(eliminar);
    await waitFor(() => expect(eliminar).toHaveFocus());
    fireEvent.keyDown(eliminar, { key: "Home" });
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();

    fireEvent.mouseDown(screen.getByRole("menu"));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Editar" }), {
      key: "Escape",
    });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(btn).toHaveFocus();

    fireEvent.click(btn);
    fireEvent.mouseDown(screen.getByRole("button", { name: "fuera" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("Tab cierra y devuelve el foco al botón, para seguir el orden de la página desde ahí", () => {
    render(<Menu items={opciones()} />);
    const btn = screen.getByRole("button", { name: "Más opciones" });
    fireEvent.click(btn);
    const editar = screen.getByRole("menuitem", { name: "Editar" });
    editar.focus();
    fireEvent.keyDown(editar, { key: "Tab" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(btn).toHaveFocus();
  });

  it("se abre hacia abajo, con el borde derecho alineado al del botón (end)", () => {
    mockRects({ top: 100, left: 400, width: 32, height: 32 });
    render(<Menu items={opciones()} />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));
    const menu = screen.getByRole("menu");
    // bottom del botón + 6; right del botón - ancho del panel
    expect(menu.style.top).toBe("138px");
    expect(menu.style.left).toBe(`${432 - 180}px`);
  });

  it("align start alinea los bordes izquierdos", () => {
    mockRects({ top: 100, left: 400, width: 32, height: 32 });
    render(<Menu items={opciones()} align="start" />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));
    expect(screen.getByRole("menu").style.left).toBe("400px");
  });

  it("se abre hacia arriba si el botón está cerca del borde inferior", () => {
    const top = window.innerHeight - 40;
    mockRects({ top, left: 400, width: 32, height: 32 });
    render(<Menu items={opciones()} />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));
    // top del botón - 6 - alto del panel
    expect(screen.getByRole("menu").style.top).toBe(`${top - 6 - 120}px`);
  });

  it("se queda dentro de la ventana, a 8px de los bordes", () => {
    mockRects({ top: 100, left: 10, width: 32, height: 32 });
    const { unmount } = render(<Menu items={opciones()} />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));
    expect(screen.getByRole("menu").style.left).toBe("8px");
    unmount();

    jest.restoreAllMocks();
    mockRects({
      top: 100,
      left: window.innerWidth - 20,
      width: 32,
      height: 32,
    });
    render(<Menu items={opciones()} align="start" />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));
    expect(screen.getByRole("menu").style.left).toBe(
      `${window.innerWidth - 180 - 8}px`,
    );
  });

  it("sigue al botón al desplazar o cambiar el tamaño, y se cierra si el botón sale de la vista", () => {
    const rects = mockRects({ top: 100, left: 400, width: 32, height: 32 });
    render(<Menu items={opciones()} />);
    fireEvent.click(screen.getByRole("button", { name: "Más opciones" }));

    rects.trigger = { top: 50, left: 400, width: 32, height: 32 };
    fireEvent.scroll(window);
    expect(screen.getByRole("menu").style.top).toBe("88px");

    rects.trigger = { top: 200, left: 300, width: 32, height: 32 };
    fireEvent(window, new Event("resize"));
    expect(screen.getByRole("menu").style.top).toBe("238px");
    expect(screen.getByRole("menu").style.left).toBe(`${332 - 180}px`);

    rects.trigger = { top: -80, left: 300, width: 32, height: 32 };
    fireEvent.scroll(window);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("dentro de un Drawer: queda fuera del panel del drawer, elegir llama a onSelect y Escape cierra solo el menú", () => {
    const onClose = jest.fn();
    const items = opciones();
    render(
      <Drawer isOpen onClose={onClose} title="Detalle">
        <Menu items={items} />
      </Drawer>,
    );
    const btn = screen.getByRole("button", { name: "Más opciones" });
    fireEvent.click(btn);
    const menu = screen.getByRole("menu");
    expect(screen.getByRole("dialog")).not.toContainElement(menu);

    fireEvent.mouseDown(menu);
    const editar = screen.getByRole("menuitem", { name: "Editar" });
    fireEvent.keyDown(editar, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.click(btn);
    fireEvent.mouseDown(screen.getByRole("menuitem", { name: "Eliminar" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Eliminar" }));
    expect(items[2].onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });
});
