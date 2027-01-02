import { fireEvent, render, screen, within } from "@testing-library/react";
import { useToast } from "@rubenpazch/toast";
import AppShell from "./AppShell";

const sections = [
  {
    items: [
      { label: "Inicio", href: "/" },
      { label: "Cobros", href: "/cobros" },
    ],
  },
];

describe("AppShell", () => {
  it("barra lateral, cabecera y contenido principal", () => {
    render(
      <AppShell
        sections={sections}
        currentPath="/cobros"
        title="Cobros"
        headerActions={<button>Salir</button>}
      >
        <p>contenido</p>
      </AppShell>,
    );
    expect(
      screen.getByRole("navigation", { name: "Navegación principal" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveTextContent("contenido");
    expect(screen.getByRole("link", { name: "Cobros" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
  });

  it("el pie de la barra recibe si está colapsada", () => {
    render(
      <AppShell
        sections={sections}
        sidebarFooter={({ collapsed }) => (
          <span>{collapsed ? "pie compacto" : "pie completo"}</span>
        )}
      >
        <p>contenido</p>
      </AppShell>,
    );
    expect(screen.getByText("pie completo")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));
    expect(screen.getByText("pie compacto")).toBeInTheDocument();
  });

  it("collapsePosition llega a la barra: el botón para colapsar va arriba, fuera del pie", () => {
    render(
      <AppShell
        sections={sections}
        brand="Panel"
        collapsePosition="top"
        sidebarFooter={<span>solo salir</span>}
      >
        <p>contenido</p>
      </AppShell>,
    );
    const boton = screen.getByRole("button", { name: "Contraer menú" });
    expect(boton.parentElement).toContainElement(screen.getByText("Panel"));
    expect(screen.getByText("solo salir").parentElement).not.toContainElement(
      boton,
    );
  });

  it("el enlace 'Saltar al contenido' apunta al main", () => {
    render(<AppShell sections={sections}>x</AppShell>);
    const skip = screen.getByRole("link", { name: "Saltar al contenido" });
    expect(skip.getAttribute("href")).toBe(`#${screen.getByRole("main").id}`);
  });

  it("el botón ☰ abre el cajón en móvil y Escape lo cierra", () => {
    render(<AppShell sections={sections}>x</AppShell>);
    const btn = screen.getByRole("button", { name: "Abrir menú" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    // El botón Cerrar del cajón solo se ve en móvil (CSS real del Sidebar compilado).
    fireEvent.keyDown(document, { key: "Escape" });
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });
});

describe("AppShell + toasts", () => {
  it("incluye ToastProvider: useToast() funciona dentro del panel", () => {
    function Guardar() {
      const toast = useToast();
      return (
        <button onClick={() => toast.exito("Cambios guardados")}>
          Guardar
        </button>
      );
    }
    render(
      <AppShell
        title="Panel"
        sections={[{ items: [{ label: "Inicio", href: "/" }] }]}
      >
        <Guardar />
      </AppShell>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    expect(screen.getByRole("status")).toHaveTextContent("Cambios guardados");
  });
});

it("pinta los toasts sobre la cabecera, en la columna del contenido (no tapan el menú ni empujan)", () => {
  function Guardar() {
    const toast = useToast();
    return (
      <button onClick={() => toast.error("No se pudo guardar")}>Guardar</button>
    );
  }
  const { container } = render(
    <AppShell
      title="Panel"
      sections={[{ items: [{ label: "Inicio", href: "/" }] }]}
    >
      <Guardar />
    </AppShell>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
  const alerta = screen.getByRole("alert");
  const cabecera = container.querySelector("header")!;
  // El toast está en la columna de la cabecera, pero fuera de ella, de <main> y del menú.
  expect(cabecera.parentElement!.contains(alerta)).toBe(false);
  expect(cabecera.parentElement!.parentElement!.contains(alerta)).toBe(true);
  expect(container.querySelector("main")!.contains(alerta)).toBe(false);
  expect(container.querySelector("nav")?.contains(alerta) ?? false).toBe(false);
});

it("loading muestra la carga solo en el contenido: el menú y la cabecera siguen igual", () => {
  const { container } = render(
    <AppShell
      title="Panel"
      loading
      sections={[{ items: [{ label: "Inicio", href: "/" }] }]}
    >
      <p>Lista de usuarios</p>
    </AppShell>,
  );
  const carga = screen.getByRole("status");
  expect(carga).toHaveTextContent("Cargando");
  expect(container.querySelector("main")!.contains(carga)).toBe(true);
  expect(
    screen.getByText("Lista de usuarios").closest("[aria-busy]"),
  ).toHaveAttribute("aria-busy", "true");
  expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument();
  expect(container.querySelector("header")).toHaveTextContent("Panel");
});

it('bottomNav agrega la barra inferior con "Más", que abre el menú lateral', () => {
  render(
    <AppShell
      sections={sections}
      currentPath="/cobros"
      bottomNav={{
        items: [{ label: "Cobros", href: "/cobros", icon: <svg /> }],
      }}
    >
      <p>contenido</p>
    </AppShell>,
  );
  const barra = screen.getByRole("navigation", {
    name: "Secciones principales",
  });
  expect(barra).toBeInTheDocument();
  const mas = screen.getByRole("button", { name: "Más" });
  expect(mas).not.toHaveAttribute("aria-current");
  fireEvent.click(mas);
  expect(mas).toHaveAttribute("aria-current", "page");
});

it('"Más" queda activo cuando la página actual no está en la barra inferior', () => {
  render(
    <AppShell
      sections={sections}
      currentPath="/reportes"
      bottomNav={{
        items: [{ label: "Cobros", href: "/cobros", icon: <svg /> }],
      }}
    >
      <p>contenido</p>
    </AppShell>,
  );
  expect(screen.getByRole("button", { name: "Más" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

it('"Más" también queda activo si la barra inferior incluye el inicio', () => {
  render(
    <AppShell
      sections={sections}
      currentPath="/reportes"
      bottomNav={{ items: [{ label: "Inicio", href: "/", icon: <svg /> }] }}
    >
      <p>contenido</p>
    </AppShell>,
  );
  expect(screen.getByRole("button", { name: "Más" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

describe("AppShell: subheader", () => {
  function Guardar() {
    const toast = useToast();
    return (
      <button onClick={() => toast.error("No se pudo guardar")}>Guardar</button>
    );
  }

  it("va bajo la cabecera, fuera del contenido (no se va con el scroll), y los mensajes no lo desplazan", () => {
    render(
      <AppShell
        title="Receta"
        sections={sections}
        subheader={
          <nav aria-label="Migas de pan">Pacientes / Ana / Receta</nav>
        }
      >
        <Guardar />
      </AppShell>,
    );
    const migas = screen.getByRole("navigation", { name: "Migas de pan" });
    const header = screen.getByRole("banner");
    expect(screen.getByRole("main")).not.toContainElement(migas);
    // Mismo bloque fijo que la cabecera, justo después de ella
    expect(migas.closest("div")?.parentElement).toBe(header.parentElement);
    expect(
      header.compareDocumentPosition(migas) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Guardar" }));
    const alerta = screen.getByRole("alert");
    // La franja va fuera del bloque de la cabecera y las migas: no les quita lugar
    expect(header.parentElement).not.toContainElement(alerta);
  });

  it("sin subheader no agrega nada bajo la cabecera", () => {
    render(<AppShell sections={sections}>x</AppShell>);
    expect(screen.getByRole("banner").nextElementSibling).toBeNull();
  });

  it("sidebarTone y sidebarColor tiñen la barra lateral", () => {
    render(
      <AppShell sections={sections} sidebarTone="solid" sidebarColor="#EC6820">
        x
      </AppShell>,
    );
    const bar = screen.getByRole("complementary");
    expect(bar).toHaveAttribute("data-tone", "solid");
    expect(bar.style.getPropertyValue("--sb-tone")).toBe("#EC6820");
  });
});

it("con más de 4 secciones, la barra inferior muestra 4 y «Más»; la activa que no entra marca «Más»", () => {
  const items = ["Uno", "Dos", "Tres", "Cuatro", "Cinco", "Seis"].map(
    (label) => ({ label, href: `/${label}`, icon: <svg /> }),
  );
  render(
    <AppShell sections={[{ items }]} bottomNav={{ items }} currentPath="/Seis">
      x
    </AppShell>,
  );
  const barra = within(
    screen.getByRole("navigation", { name: "Secciones principales" }),
  );
  expect(barra.getAllByRole("link").map((a) => a.textContent)).toEqual([
    "Uno",
    "Dos",
    "Tres",
    "Cuatro",
  ]);
  expect(barra.getByRole("button", { name: "Más" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});
