/**
 * @jest-environment jsdom
 */
/// <reference types="@testing-library/jest-dom" />
import {
  expect,
  describe,
  it,
  beforeEach,
  afterEach,
  jest,
} from "@jest/globals";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import matchers from "@testing-library/jest-dom/matchers";
import Drawer from "./Drawer";

expect.extend(matchers);

declare module "expect" {
  // Augment Jest's matcher typings with the jest-dom matchers we use in this suite.
  interface Matchers<R = void, T = unknown> {
    toBeInTheDocument(): R;
    toHaveAttribute(attr: string, value?: unknown): R;
    toContainElement(element: HTMLElement | null): R;
  }
}

// Mock the icons module with proper React element
jest.mock("@rubenpazch/icons", () => ({
  CloseIcon: (props: any) => (
    <svg data-testid="close-icon" {...props}>
      X
    </svg>
  ),
}));

describe("Drawer Component", () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  describe("Rendering", () => {
    it("should render drawer when isOpen is true", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} title="Test Drawer">
          <div>Drawer Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByText("Drawer Content")).toBeInTheDocument();
        expect(screen.getByText("Test Drawer")).toBeInTheDocument();
      });
    });

    it("should not render drawer when isOpen is false", () => {
      const { container } = render(
        <Drawer isOpen={false} onClose={mockOnClose}>
          <div>Drawer Content</div>
        </Drawer>,
      );

      expect(container.firstChild).toBeNull();
      expect(screen.queryByText("Drawer Content")).not.toBeInTheDocument();
    });

    it("should render with footer when provided", async () => {
      render(
        <Drawer
          isOpen={true}
          onClose={mockOnClose}
          footer={
            <div>
              <button>Apply</button>
              <button>Cancel</button>
            </div>
          }
        >
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByText("Apply")).toBeInTheDocument();
        expect(screen.getByText("Cancel")).toBeInTheDocument();
      });
    });

    it("should render close icon button", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} title="Test">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByTestId("close-icon")).toBeInTheDocument();
      });
    });
  });

  describe("Header actions", () => {
    it("puts the actions in the header, after the title and before closing", async () => {
      const onSave = jest.fn();
      render(
        <Drawer
          isOpen={true}
          onClose={mockOnClose}
          title="Editar pasajero"
          headerActions={<button onClick={onSave}>Guardar</button>}
        >
          <div>Formulario</div>
        </Drawer>,
      );

      const save = await screen.findByRole("button", { name: "Guardar" });
      const title = screen.getByRole("heading", { name: "Editar pasajero" });
      const close = screen.getByRole("button", { name: "Cerrar" });
      // Same row as the title: title, actions, close
      expect(title.parentElement).toContainElement(save);
      expect(
        title.compareDocumentPosition(save) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        save.compareDocumentPosition(close) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      fireEvent.click(save);
      expect(onSave).toHaveBeenCalled();
    });
  });

  describe("Close Behavior", () => {
    it("should call onClose when close button is clicked", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} title="Test">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByLabelText("Cerrar")).toBeInTheDocument();
      });

      const closeButton = screen.getByLabelText("Cerrar");
      fireEvent.click(closeButton);

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it("should call onClose when overlay is clicked", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      const overlay = screen.getByRole("dialog").firstChild as HTMLElement;
      fireEvent.click(overlay);

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it("should not call onClose when overlay is clicked if closeOnOverlayClick is false", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} closeOnOverlayClick={false}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByRole("dialog")).toBeInTheDocument();
      });

      const overlay = screen.getByRole("dialog").firstChild as HTMLElement;
      fireEvent.click(overlay);

      expect(mockOnClose).not.toHaveBeenCalled();
    });

    it("should call onClose when Escape key is pressed", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByText("Content")).toBeInTheDocument();
      });

      fireEvent.keyDown(document, { key: "Escape" });

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it("should not call onClose when Escape is pressed if closeOnEscape is false", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} closeOnEscape={false}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        expect(screen.getByText("Content")).toBeInTheDocument();
      });

      fireEvent.keyDown(document, { key: "Escape" });

      expect(mockOnClose).not.toHaveBeenCalled();
    });
  });

  describe("Positioning", () => {
    it("should apply left position classes", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} position="left">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-position", "left");
      });
    });

    it("should apply right position classes", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} position="right">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-position", "right");
      });
    });

    it("should apply top position classes", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} position="top">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-position", "top");
      });
    });

    it("should apply bottom position classes", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} position="bottom">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-position", "bottom");
      });
    });
  });

  describe("Size", () => {
    it("should apply medium size by default", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-size", "md");
      });
    });

    it("should apply small size", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} size="sm">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-size", "sm");
      });
    });

    it("should apply large size", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} size="lg">
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const drawer = screen
          .getByRole("dialog")
          .querySelector('div[tabindex="-1"]');
        expect(drawer).toHaveAttribute("data-size", "lg");
      });
    });
  });

  describe("Overlay", () => {
    it("should show overlay by default", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const overlay = screen.getByTestId("drawer-overlay");
        expect(overlay).toBeInTheDocument();
      });
    });

    it("should hide overlay when showOverlay is false", async () => {
      render(
        <Drawer isOpen={true} onClose={mockOnClose} showOverlay={false}>
          <div>Content</div>
        </Drawer>,
      );

      await waitFor(() => {
        const overlay = screen.queryByTestId("drawer-overlay");
        expect(overlay).not.toBeInTheDocument();
      });
    });
  });

  describe("keepMounted", () => {
    const Field = () => {
      const [value, setValue] = React.useState("");
      return (
        <input
          aria-label="Nombre"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      );
    };

    const renderDrawer = (isOpen: boolean, keepMounted?: boolean) => (
      <Drawer
        isOpen={isOpen}
        onClose={mockOnClose}
        title="Filtros"
        keepMounted={keepMounted}
      >
        <Field />
      </Drawer>
    );

    it("keeps what was typed when it opens again", async () => {
      const { rerender } = render(renderDrawer(true, true));
      fireEvent.change(screen.getByLabelText("Nombre"), {
        target: { value: "Quispe" },
      });

      rerender(renderDrawer(false, true));
      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
      );
      rerender(renderDrawer(true, true));

      expect(screen.getByLabelText("Nombre")).toHaveValue("Quispe");
    });

    it("hides the closed drawer from the keyboard and screen readers", async () => {
      const { rerender, container } = render(renderDrawer(true, true));

      rerender(renderDrawer(false, true));

      await waitFor(() =>
        expect(container.firstChild).toHaveAttribute("aria-hidden", "true"),
      );
      expect(container.firstChild).toHaveAttribute("inert");
    });

    it("still removes the content on close by default", async () => {
      const { rerender, container } = render(renderDrawer(true));

      rerender(renderDrawer(false));

      await waitFor(() => expect(container.firstChild).toBeNull());
    });
  });

  it("names each open drawer after its own title", () => {
    render(
      <>
        <Drawer isOpen onClose={mockOnClose} title="Filtrar">
          a
        </Drawer>
        <Drawer isOpen onClose={mockOnClose} title="Ordenar">
          b
        </Drawer>
      </>,
    );

    expect(screen.getByRole("dialog", { name: "Filtrar" })).toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Ordenar" })).toBeInTheDocument();
  });

  it("does not submit the form it is in when closed", () => {
    const onSubmit = jest.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Drawer isOpen onClose={mockOnClose} title="Cliente">
          contenido
        </Drawer>
      </form>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Cerrar" }));

    expect(mockOnClose).toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("Drawer: foco al abrirse", () => {
  const nextFrames = () =>
    new Promise<void>((done) =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setTimeout(done, 0)),
      ),
    );

  it("enfoca el panel al abrirse si el foco está fuera", async () => {
    render(
      <Drawer isOpen onClose={() => {}} title="Presupuesto">
        <input aria-label="Adelanto" />
      </Drawer>,
    );
    // El panel (tabindex -1, dentro del diálogo) recibe el foco
    await waitFor(() =>
      expect(document.activeElement).toHaveAttribute("tabindex", "-1"),
    );
    expect(screen.getByRole("dialog")).toContainElement(
      document.activeElement as HTMLElement,
    );
  });

  it("no le quita el foco a un campo de adentro que ya lo tiene (lo escrito no se corre)", async () => {
    render(
      <Drawer isOpen onClose={() => {}} title="Presupuesto">
        <input aria-label="Adelanto" defaultValue="0" />
      </Drawer>,
    );
    const field = screen.getByRole("textbox", { name: "Adelanto" });
    field.focus();
    // Pasa el momento en que el panel se enfocaría (dos cuadros tras abrir)
    await nextFrames();
    await nextFrames();
    expect(field).toHaveFocus();
  });

  it("open es el nombre actual y manda sobre isOpen", () => {
    const { rerender } = render(
      <Drawer open onClose={() => {}} title="Filtros">
        x
      </Drawer>,
    );
    expect(screen.getByRole("dialog")).toBeTruthy();
    rerender(
      <Drawer
        open={false}
        isOpen
        onClose={() => {}}
        title="Filtros"
        keepMounted
      >
        x
      </Drawer>,
    );
    expect(document.body.style.overflow).toBe("");
  });
});
