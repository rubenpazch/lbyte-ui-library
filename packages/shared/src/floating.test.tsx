import { useRef, useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { useEscapeKey, useFloatingPanel, type FloatingPanelOptions } from ".";

const rect = (left: number, top: number, width: number, height: number) =>
  ({
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
  }) as DOMRect;

type Opciones = Omit<FloatingPanelOptions, "open" | "anchorRef" | "panelRef">;

const Panel = (props: Opciones) => {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [, refresh] = useState(0);
  useFloatingPanel({ open: true, anchorRef, panelRef, ...props });
  return (
    <>
      <button ref={anchorRef} onClick={() => refresh((n) => n + 1)}>
        ancla
      </button>
      <div ref={panelRef} data-testid="panel" />
    </>
  );
};

/** jsdom no mide: el ancla y el tamaño del panel se dan aquí. Pantalla: 1024 × 768. */
const medir = (m: { ancla: DOMRect; ancho: number; alto: number }) => {
  const proto = HTMLElement.prototype;
  jest.spyOn(proto, "getBoundingClientRect").mockImplementation(() => m.ancla);
  jest.spyOn(proto, "offsetWidth", "get").mockImplementation(() => m.ancho);
  jest.spyOn(proto, "offsetHeight", "get").mockImplementation(() => m.alto);
  return m;
};
const panel = () => screen.getByTestId("panel");

afterEach(() => jest.restoreAllMocks());

describe("useFloatingPanel", () => {
  it("se abre en su lado, alineado con el inicio", () => {
    medir({ ancla: rect(100, 100, 300, 40), ancho: 320, alto: 390 });
    render(<Panel gap={8} />);
    expect(panel().dataset.side).toBe("bottom");
    expect(panel()).toHaveStyle({ left: "100px", top: "148px" });
  });

  it("si no cabe abajo ni arriba, pasa a un costado sin salirse de la pantalla", () => {
    medir({ ancla: rect(100, 380, 300, 40), ancho: 320, alto: 390 });
    render(<Panel gap={8} fallbackSides={["top", "right", "left"]} />);
    expect(panel().dataset.side).toBe("right");
    expect(panel()).toHaveStyle({ left: "408px", top: "370px" });
  });

  it("si no cabe en ningún lado, limita su alto donde hay más sitio", () => {
    medir({ ancla: rect(0, 350, 1024, 40), ancho: 320, alto: 600 });
    render(<Panel fallbackSides={["top", "right", "left"]} />);
    expect(panel()).toHaveStyle({ maxHeight: "366px", top: "394px" });
  });

  it("no cambia de lado mientras quepa en el que está", () => {
    const m = medir({ ancla: rect(0, 380, 200, 40), ancho: 200, alto: 350 });
    render(<Panel />);
    expect(panel().dataset.side).toBe("top");
    m.alto = 300; // ahora también cabría abajo, su lado preferido
    fireEvent.click(screen.getByRole("button"));
    expect(panel().dataset.side).toBe("top");
  });

  it("centrado junto al borde se corre, y dice dónde quedó el centro del elemento", () => {
    medir({ ancla: rect(990, 300, 30, 30), ancho: 200, alto: 30 });
    render(<Panel side="top" align="center" />);
    expect(panel()).toHaveStyle({ left: "816px", top: "266px" });
    expect(panel().style.getPropertyValue("--lb-anchor-x")).toBe("189px");
  });

  it("a pantalla completa el lugar lo da su CSS", () => {
    medir({ ancla: rect(100, 100, 300, 40), ancho: 320, alto: 390 });
    render(<Panel fullScreen />);
    expect(panel().style.left).toBe("");
    expect(panel().dataset.side).toBeUndefined();
  });
});

describe("useEscapeKey con varias capas", () => {
  const Capa = (p: { cerrar: () => void; passive?: boolean }) => {
    const [abierta, setAbierta] = useState(true);
    useEscapeKey(
      () => {
        setAbierta(false);
        p.cerrar();
      },
      abierta,
      { passive: p.passive },
    );
    return null;
  };
  const escape = () => fireEvent.keyDown(document, { key: "Escape" });

  it("cada Escape cierra solo la última que se abrió", () => {
    const ventana = jest.fn();
    const calendario = jest.fn();
    render(
      <>
        <Capa cerrar={ventana} />
        <Capa cerrar={calendario} />
      </>,
    );
    escape();
    expect(calendario).toHaveBeenCalledTimes(1);
    expect(ventana).not.toHaveBeenCalled();
    escape();
    expect(calendario).toHaveBeenCalledTimes(1);
    expect(ventana).toHaveBeenCalledTimes(1);
  });

  it("una capa pasiva se cierra sin gastar la tecla", () => {
    const ventana = jest.fn();
    const ayuda = jest.fn();
    render(
      <>
        <Capa cerrar={ventana} />
        <Capa cerrar={ayuda} passive />
      </>,
    );
    escape();
    expect(ayuda).toHaveBeenCalledTimes(1);
    expect(ventana).toHaveBeenCalledTimes(1);
  });
});
