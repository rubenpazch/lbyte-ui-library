import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ImageViewer, {
  clampView,
  zoomAround,
  type ImageViewerItem,
} from "./ImageViewer";

const images: ImageViewerItem[] = [
  { id: 1, src: "/a.jpg", caption: "OT 101 · 12/11/2026" },
  { id: 2, src: "/b.jpg", caption: "OT 102 · 13/11/2026" },
  { id: 3, src: "/c.jpg", caption: "OT 103 · 14/11/2026" },
];

const caption = () => screen.getByRole("img").getAttribute("alt");
const zoomLevel = () => screen.getByTestId("image-viewer-zoom-level");

describe("ImageViewer", () => {
  it("opens as a modal dialog on the initial image, with focus on Close", () => {
    render(<ImageViewer images={images} initialIndex={1} onClose={() => {}} />);
    const dialog = screen.getByRole("dialog", {
      name: "Vista previa de OT 102 · 13/11/2026",
    });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(caption()).toBe("OT 102 · 13/11/2026");
    expect(screen.getByText("2 de 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();
  });

  it("locks page scroll while open and restores it on close", () => {
    const { unmount } = render(
      <ImageViewer images={images} onClose={() => {}} />,
    );
    expect(document.body.style.overflow).toBe("hidden");
    unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("moves between images with buttons and arrow keys, wrapping around", async () => {
    render(<ImageViewer images={images} onClose={() => {}} />);
    await userEvent.click(
      screen.getByRole("button", { name: "Imagen siguiente" }),
    );
    expect(caption()).toBe("OT 102 · 13/11/2026");
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(caption()).toBe("OT 103 · 14/11/2026");
  });

  it("reports index changes and follows a controlled index", () => {
    const onIndexChange = jest.fn();
    const { rerender } = render(
      <ImageViewer
        images={images}
        index={0}
        onIndexChange={onIndexChange}
        onClose={() => {}}
      />,
    );
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(onIndexChange).toHaveBeenCalledWith(1);
    // Controlled: it waits for the parent
    expect(caption()).toBe("OT 101 · 12/11/2026");
    rerender(
      <ImageViewer
        images={images}
        index={2}
        onIndexChange={onIndexChange}
        onClose={() => {}}
      />,
    );
    expect(caption()).toBe("OT 103 · 14/11/2026");
  });

  it("zooms with the buttons and keys, and 0 or the level resets", async () => {
    render(<ImageViewer images={images} onClose={() => {}} />);
    expect(zoomLevel()).toHaveTextContent("100 %");
    expect(screen.getByRole("button", { name: "Alejar" })).toBeDisabled();

    await userEvent.click(screen.getByRole("button", { name: "Acercar" }));
    expect(zoomLevel()).toHaveTextContent("150 %");
    fireEvent.keyDown(window, { key: "+" });
    expect(zoomLevel()).toHaveTextContent("225 %");
    fireEvent.keyDown(window, { key: "0" });
    expect(zoomLevel()).toHaveTextContent("100 %");

    fireEvent.keyDown(window, { key: "+" });
    await userEvent.click(zoomLevel());
    expect(zoomLevel()).toHaveTextContent("100 %");
  });

  it("goes back to 100 % when the image changes", () => {
    render(<ImageViewer images={images} onClose={() => {}} />);
    fireEvent.keyDown(window, { key: "+" });
    expect(zoomLevel()).toHaveTextContent("150 %");
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(zoomLevel()).toHaveTextContent("100 %");
  });

  // The view used to remember the image it belonged to: back on that image
  // (without zooming in another one) the old zoom came back
  it("stays at 100 % when coming back to an image already seen", () => {
    render(<ImageViewer images={images} onClose={() => {}} />);
    fireEvent.keyDown(window, { key: "+" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(caption()).toBe("OT 101 · 12/11/2026");
    expect(zoomLevel()).toHaveTextContent("100 %");

    fireEvent.keyDown(window, { key: "+" });
    expect(zoomLevel()).toHaveTextContent("150 %");
  });

  it("stays at 100 % when a controlled index comes back to the same image", () => {
    const Controlled = () => {
      const [index, setIndex] = React.useState(0);
      return (
        <ImageViewer
          images={images}
          index={index}
          onIndexChange={setIndex}
          onClose={() => {}}
        />
      );
    };
    render(<Controlled />);
    fireEvent.keyDown(window, { key: "+" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(caption()).toBe("OT 101 · 12/11/2026");
    expect(zoomLevel()).toHaveTextContent("100 %");
  });

  it("closes with Escape without letting the key reach the page", () => {
    const onClose = jest.fn();
    const underneath = jest.fn();
    document.addEventListener("keydown", underneath);
    render(<ImageViewer images={images} onClose={onClose} />);
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(underneath).not.toHaveBeenCalled();
    document.removeEventListener("keydown", underneath);
  });

  it("shows download and open in new tab only when handled", async () => {
    const onDownload = jest.fn();
    const onOpenInNewTab = jest.fn();
    const { unmount } = render(
      <ImageViewer images={images} onClose={() => {}} />,
    );
    expect(
      screen.queryByRole("button", { name: "Descargar" }),
    ).not.toBeInTheDocument();
    unmount();
    render(
      <ImageViewer
        images={images}
        initialIndex={2}
        onClose={() => {}}
        onDownload={onDownload}
        onOpenInNewTab={onOpenInNewTab}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Descargar" }));
    expect(onDownload).toHaveBeenCalledWith(images[2], 2);
    await userEvent.click(
      screen.getByRole("button", { name: "Abrir en una pestaña nueva" }),
    );
    expect(onOpenInNewTab).toHaveBeenCalledWith(images[2], 2);
  });

  it("hides navigation and counter with a single image", () => {
    render(<ImageViewer images={[images[0]]} onClose={() => {}} />);
    expect(
      screen.queryByRole("button", { name: "Imagen siguiente" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId("image-viewer-counter"),
    ).not.toBeInTheDocument();
  });

  it("shows loading while the image has no src, and the error state", () => {
    const { rerender } = render(
      <ImageViewer images={[{ caption: "Foto" }]} onClose={() => {}} />,
    );
    expect(
      screen.getByRole("status", { name: "Cargando imagen…" }),
    ).toBeInTheDocument();
    rerender(
      <ImageViewer
        images={[{ caption: "Foto", status: "error" }]}
        onClose={() => {}}
      />,
    );
    expect(
      screen.getByText("No se pudo cargar la imagen."),
    ).toBeInTheDocument();
  });

  it("shows the error when the image fails to load", () => {
    render(
      <ImageViewer
        images={[{ src: "/roto.jpg", caption: "Foto" }]}
        onClose={() => {}}
      />,
    );
    act(() => {
      fireEvent.error(screen.getByRole("img"));
    });
    expect(
      screen.getByText("No se pudo cargar la imagen."),
    ).toBeInTheDocument();
  });

  it("accepts custom labels", () => {
    render(
      <ImageViewer
        images={images}
        onClose={() => {}}
        labels={{ close: "Close", counter: "{current}/{total}" }}
      />,
    );
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    expect(screen.getByText("1/3")).toBeInTheDocument();
  });
});

describe("zoom math", () => {
  it("zoomAround keeps the anchor point in place", () => {
    const next = zoomAround({ scale: 1, x: 0, y: 0 }, 2, { x: 100, y: 50 });
    expect(next).toEqual({ scale: 2, x: -100, y: -50 });
  });

  it("zoomAround clamps the scale between 1 and 5", () => {
    expect(zoomAround({ scale: 1, x: 0, y: 0 }, 9, { x: 0, y: 0 }).scale).toBe(
      5,
    );
    expect(
      zoomAround({ scale: 2, x: 0, y: 0 }, 0.2, { x: 0, y: 0 }).scale,
    ).toBe(1);
  });

  it("clampView keeps the zoomed image covering the stage", () => {
    const view = clampView(
      { scale: 2, x: 999, y: -999 },
      { width: 400, height: 300 },
      { width: 400, height: 300 },
    );
    expect(view).toEqual({ scale: 2, x: 200, y: -150 });
  });

  it("clampView snaps back to 100 % near the minimum", () => {
    expect(
      clampView(
        { scale: 1.03, x: 10, y: 10 },
        { width: 400, height: 300 },
        { width: 400, height: 300 },
      ),
    ).toEqual({ scale: 1, x: 0, y: 0 });
  });
});
