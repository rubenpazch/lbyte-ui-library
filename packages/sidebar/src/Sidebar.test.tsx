import { fireEvent, render, screen } from "@testing-library/react";
import Sidebar from "./Sidebar";
import type { SidebarSection } from "./Sidebar";

const sections: SidebarSection[] = [
  {
    title: "General",
    items: [
      { label: "Inicio", href: "/" },
      { label: "Obligaciones", href: "/obligaciones", badge: 3 },
    ],
  },
  {
    title: "Gestión",
    items: [
      {
        label: "Reportes",
        children: [
          { label: "Mensual", href: "/reportes/mensual" },
          { label: "Anual", href: "/reportes/anual" },
        ],
      },
    ],
  },
];

describe("Sidebar", () => {
  beforeEach(() => window.localStorage.clear());

  it.each(["/", "#/"])(
    "con el inicio en %s no lo marca en las demás",
    (raiz) => {
      render(
        <Sidebar
          currentPath={`${raiz}cobros`}
          sections={[
            {
              items: [
                { label: "Inicio", href: raiz },
                { label: "Cobros", href: `${raiz}cobros` },
              ],
            },
          ]}
        />,
      );
      const actual = document.querySelectorAll('[aria-current="page"]');
      expect([...actual].map((a) => a.getAttribute("href"))).toEqual([
        `${raiz}cobros`,
      ]);
    },
  );

  it("navegación con la página actual marcada (también en subrutas)", () => {
    render(<Sidebar sections={sections} currentPath="/obligaciones/12" />);
    expect(
      screen.getByRole("navigation", { name: "Navegación principal" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Obligaciones/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: "Inicio" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("grupos: se abren solos si una subopción está activa y se pliegan", () => {
    render(<Sidebar sections={sections} currentPath="/reportes/anual" />);
    const grupo = screen.getByRole("button", { name: "Reportes" });
    expect(grupo).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Anual" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    fireEvent.click(grupo);
    expect(grupo).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("link", { name: "Anual" }),
    ).not.toBeInTheDocument();
  });

  it("un solo grupo abierto: abrir otro, arriba o abajo, cierra el anterior", () => {
    const grupo = (label: string, href: string) => ({
      label,
      children: [{ label: `Lista de ${label}`, href }],
    });
    const menu = (path: string) => (
      <Sidebar
        sections={[
          {
            items: [grupo("Usuarios", "/usuarios"), grupo("Ventas", "/ventas")],
          },
        ]}
        bottomSections={[{ items: [grupo("Ajustes", "/ajustes")] }]}
        currentPath={path}
      />
    );
    const abiertos = () =>
      ["Usuarios", "Ventas", "Ajustes"].filter(
        (name) =>
          screen.getByRole("button", { name }).getAttribute("aria-expanded") ===
          "true",
      );
    const { rerender } = render(menu("/usuarios"));
    expect(abiertos()).toEqual(["Usuarios"]);
    fireEvent.click(screen.getByRole("button", { name: "Ventas" }));
    expect(abiertos()).toEqual(["Ventas"]);
    fireEvent.click(screen.getByRole("button", { name: "Ajustes" }));
    expect(abiertos()).toEqual(["Ajustes"]);
    // Going to a page opens the group of that page; one outside every group changes nothing
    rerender(menu("/ventas"));
    expect(abiertos()).toEqual(["Ventas"]);
    rerender(menu("/perfil"));
    expect(abiertos()).toEqual(["Ventas"]);
    rerender(menu("/ventas"));
    expect(abiertos()).toEqual(["Ventas"]);
  });

  it("colapsa, mantiene los nombres accesibles y recuerda la preferencia", () => {
    const { unmount } = render(
      <Sidebar sections={sections} storageKey="menu" />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));
    expect(
      screen.getByRole("button", { name: "Expandir menú" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument();
    expect(window.localStorage.getItem("menu")).toBe("1");
    unmount();
    render(<Sidebar sections={sections} storageKey="menu" />);
    expect(
      screen.getByRole("button", { name: "Expandir menú" }),
    ).toBeInTheDocument();
  });

  it("collapsePosition top: el botón para colapsar va arriba, junto al logo, y no en el pie", () => {
    render(
      <Sidebar
        sections={sections}
        brand="L BYTE"
        brandCollapsed="LB"
        footer={<span>pie</span>}
        collapsePosition="top"
      />,
    );
    const boton = screen.getByRole("button", { name: "Contraer menú" });
    const nav = screen.getByRole("navigation", {
      name: "Navegación principal",
    });
    // Antes de la navegación en el documento (arriba), con el logo; el pie queda sin el botón
    expect(
      boton.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(boton.parentElement).toContainElement(screen.getByText("L BYTE"));
    expect(screen.getByText("pie").parentElement).not.toContainElement(boton);
    fireEvent.click(boton);
    expect(
      screen.getByRole("button", { name: "Expandir menú" }),
    ).toBeInTheDocument();
    expect(screen.getByText("LB")).toBeInTheDocument();
  });

  it("collapsePosition top sin pie: no deja una barra vacía abajo", () => {
    const { container } = render(
      <Sidebar sections={sections} collapsePosition="top" />,
    );
    expect(
      screen.getAllByRole("button", { name: "Contraer menú" }),
    ).toHaveLength(1);
    expect(container.querySelector("aside")?.lastElementChild?.tagName).toBe(
      "NAV",
    );
  });

  it("en modo colapsado, un grupo expande la barra", () => {
    const onCollapsedChange = jest.fn();
    render(
      <Sidebar
        sections={sections}
        collapsed
        onCollapsedChange={onCollapsedChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Reportes" }));
    expect(onCollapsedChange).toHaveBeenCalledWith(false);
  });

  it("móvil: Escape, fondo y elegir una opción cierran el cajón", () => {
    const onMobileOpenChange = jest.fn();
    render(
      <Sidebar
        sections={sections}
        mobileOpen
        onMobileOpenChange={onMobileOpenChange}
      />,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(screen.getByTestId("sidebar-backdrop"));
    fireEvent.click(screen.getByRole("link", { name: "Inicio" }));
    fireEvent.click(screen.getByRole("button", { name: "Cerrar menú" }));
    expect(onMobileOpenChange).toHaveBeenCalledTimes(4);
    expect(onMobileOpenChange).toHaveBeenCalledWith(false);
  });

  it("bottomSections: van abajo, separadas, con el mismo estado activo y colapsadas solo con icono", () => {
    render(
      <Sidebar
        sections={sections}
        bottomSections={[
          {
            items: [
              { label: "Configuración", href: "/configuracion", icon: "⚙" },
              { label: "Ayuda", href: "/ayuda", icon: "?" },
            ],
          },
        ]}
        currentPath="/ayuda"
      />,
    );
    const abajo = screen.getByTestId("sidebar-bottom");
    const nav = screen.getByRole("navigation");
    expect(nav).toContainElement(abajo);
    const ayuda = screen.getByRole("link", { name: "Ayuda" });
    expect(abajo).toContainElement(ayuda);
    expect(ayuda).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));
    expect(screen.getByRole("link", { name: "Configuración" })).toHaveAttribute(
      "title",
      "Configuración",
    );
  });

  it("sin bottomSections no hay parte de abajo", () => {
    render(<Sidebar sections={sections} />);
    expect(screen.queryByTestId("sidebar-bottom")).not.toBeInTheDocument();
  });

  it("acepta el componente Link del framework", () => {
    const Link = ({
      href,
      children,
      ...p
    }: {
      href: string;
      children: React.ReactNode;
    }) => (
      <a href={href} data-link="next" {...p}>
        {children}
      </a>
    );
    render(<Sidebar sections={sections} linkComponent={Link} />);
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute(
      "data-link",
      "next",
    );
  });

  it("el pie puede ser una función que sabe si la barra se ve colapsada", () => {
    const footer = ({ collapsed }: { collapsed: boolean }) => (
      <span>{collapsed ? "compacto" : "completo"}</span>
    );
    const { rerender } = render(
      <Sidebar sections={sections} footer={footer} />,
    );
    expect(screen.getByText("completo")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));
    expect(screen.getByText("compacto")).toBeInTheDocument();

    // En el celular el cajón siempre se abre ancho
    rerender(
      <Sidebar sections={sections} footer={footer} collapsed mobileOpen />,
    );
    expect(screen.getByText("completo")).toBeInTheDocument();
  });

  it("un pie que no es función se muestra igual, colapsada o no (compatibilidad)", () => {
    render(<Sidebar sections={sections} footer={<small>Ana Quispe</small>} />);
    expect(screen.getByText("Ana Quispe")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Contraer menú" }));
    expect(screen.getByText("Ana Quispe")).toBeInTheDocument();
  });

  it("sin tone queda como siempre, aunque reciba un color", () => {
    render(<Sidebar sections={sections} toneColor="#EC6820" />);
    const bar = screen.getByRole("complementary");
    expect(bar).toHaveAttribute("data-tone", "default");
    expect(bar).not.toHaveAttribute("style");
  });

  it("tone usa el color recibido, y solid elige el texto que contraste", () => {
    const { rerender } = render(
      <Sidebar sections={sections} tone="subtle" toneColor="#EAB308" />,
    );
    const bar = screen.getByRole("complementary");
    expect(bar).toHaveClass("subtle");
    expect(bar).not.toHaveClass("darkText");
    expect(bar.style.getPropertyValue("--sb-tone")).toBe("#EAB308");

    rerender(<Sidebar sections={sections} tone="solid" toneColor="#EAB308" />);
    expect(bar).toHaveClass("solid", "darkText");
    // White over the orange reaches 3:1
    rerender(<Sidebar sections={sections} tone="solid" toneColor="#EC6820" />);
    expect(bar).toHaveClass("solid");
    expect(bar).not.toHaveClass("darkText");
    // Without a colour, or one that cannot be read, the text is white
    rerender(<Sidebar sections={sections} tone="solid" toneColor="tomato" />);
    expect(bar).not.toHaveClass("darkText");
    rerender(<Sidebar sections={sections} tone="solid" />);
    expect(bar).toHaveClass("solid");
    expect(bar.style.getPropertyValue("--sb-tone")).toBe("");
  });
});
