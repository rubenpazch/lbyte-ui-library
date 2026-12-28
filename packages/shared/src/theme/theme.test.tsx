import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { applyStoredTheme, UiThemeProvider, useUiTheme } from ".";

type Oyente = () => void;
let sistema: Record<string, boolean>;
let oyentes: Oyente[];

const Muestra = () => {
  const t = useUiTheme();
  return (
    <>
      <output>{`${t.theme}/${t.resolvedTheme} ${t.contrast}/${t.resolvedContrast}`}</output>
      <button onClick={() => t.setTheme("dark")}>oscuro</button>
      <button onClick={() => t.setContrast("more")}>contraste</button>
    </>
  );
};

const html = document.documentElement;

beforeEach(() => {
  localStorage.clear();
  delete html.dataset.theme;
  delete html.dataset.contrast;
  sistema = { dark: false, more: false };
  oyentes = [];
  window.matchMedia = ((consulta: string) => ({
    get matches() {
      return consulta.includes("dark") ? sistema.dark : sistema.more;
    },
    addEventListener: (_: string, f: Oyente) => oyentes.push(f),
    removeEventListener: (_: string, f: Oyente) => {
      oyentes = oyentes.filter((o) => o !== f);
    },
  })) as unknown as typeof window.matchMedia;
});

describe("UiThemeProvider", () => {
  it("sigue al sistema y cambia con él sin recargar", () => {
    const { unmount } = render(<Muestra />, { wrapper: UiThemeProvider });
    expect(html).toHaveAttribute("data-theme", "light");
    act(() => {
      sistema = { dark: true, more: true };
      oyentes.forEach((f) => f());
    });
    expect(html).toHaveAttribute("data-theme", "dark");
    expect(html).toHaveAttribute("data-contrast", "more");
    expect(screen.getByRole("status")).toHaveTextContent(
      "system/dark system/more",
    );
    unmount();
    expect(oyentes).toHaveLength(0);
  });

  it("recuerda lo elegido, y el tema y el contraste no se pisan", () => {
    const { unmount } = render(<Muestra />, { wrapper: UiThemeProvider });
    fireEvent.click(screen.getByText("oscuro"));
    fireEvent.click(screen.getByText("contraste"));
    unmount();
    delete html.dataset.theme;
    applyStoredTheme();
    expect(html).toHaveAttribute("data-theme", "dark");
    render(<Muestra />, { wrapper: UiThemeProvider });
    expect(screen.getByRole("status")).toHaveTextContent("dark/dark more/more");
  });

  it("se iguala con otra pestaña e ignora un valor dañado", () => {
    render(<Muestra />, { wrapper: UiThemeProvider });
    act(() => {
      localStorage.setItem("lb-theme", "dark|normal");
      window.dispatchEvent(new StorageEvent("storage"));
    });
    expect(html).toHaveAttribute("data-theme", "dark");
    act(() => {
      localStorage.setItem("lb-theme", "xx");
      window.dispatchEvent(new StorageEvent("storage"));
    });
    expect(html).toHaveAttribute("data-theme", "light");
  });

  it("funciona sin localStorage", () => {
    const espia = jest
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("bloqueado");
      });
    const espiaSet = jest
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("bloqueado");
      });
    render(
      <UiThemeProvider storageKey="sin-almacen">
        <Muestra />
      </UiThemeProvider>,
    );
    fireEvent.click(screen.getByText("oscuro"));
    expect(html).toHaveAttribute("data-theme", "dark");
    espia.mockRestore();
    espiaSet.mockRestore();
  });

  it("se dibuja en el servidor con los valores por defecto", () => {
    expect(
      renderToString(
        <UiThemeProvider defaultTheme="dark">
          <Muestra />
        </UiThemeProvider>,
      ),
    ).toContain("dark/dark system/normal");
  });

  it("avisa si falta el proveedor", () => {
    const espia = jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Muestra />)).toThrow(/UiThemeProvider/);
    espia.mockRestore();
  });
});
