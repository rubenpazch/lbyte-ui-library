import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { UiLocaleProvider } from "@rubenpazch/shared";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";

const corta: BreadcrumbItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Pacientes", href: "/pacientes" },
  { label: "#197" },
];

const larga: BreadcrumbItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Pacientes", href: "/pacientes" },
  { label: "MARÍA DE LOS ÁNGELES HUAMANTICA", href: "/pacientes/68" },
  { label: "Recetas" },
  { label: "Receta #218", href: "/recetas/218" },
];

// Las dos variantes están en el DOM; el CSS (media query) oculta una según el ancho.
const completa = (container: HTMLElement) =>
  within(container.querySelector<HTMLElement>('[data-variant="full"]')!);
const telefono = (container: HTMLElement) =>
  within(container.querySelector<HTMLElement>('[data-variant="compact"]')!);

// Hace de Link del router: jsdom no navega, así que se registra a dónde iría.
const navegar = jest.fn();
const RouterLink = ({
  href,
  onClick,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a
    href={href}
    data-router=""
    onClick={(e) => {
      onClick?.(e);
      e.preventDefault();
      navegar(href);
    }}
    {...props}
  />
);

beforeEach(() => navegar.mockClear());

describe("Breadcrumbs", () => {
  it("en tablet y escritorio muestra la ruta completa con enlaces del linkComponent", () => {
    const { container } = render(
      <Breadcrumbs items={larga} linkComponent={RouterLink} />,
    );
    const nav = screen.getByRole("navigation", { name: "Migas de pan" });
    expect(nav).toBeInTheDocument();
    const full = completa(container);
    expect(full.getAllByRole("listitem")).toHaveLength(5);
    expect(full.getByRole("link", { name: "Inicio" })).toHaveAttribute(
      "href",
      "/",
    );
    const paciente = full.getByRole("link", {
      name: "MARÍA DE LOS ÁNGELES HUAMANTICA",
    });
    expect(paciente).toHaveAttribute("href", "/pacientes/68");
    expect(paciente).toHaveAttribute("data-router");
  });

  it("la página actual lleva aria-current y no es enlace aunque tenga href", () => {
    const { container } = render(<Breadcrumbs items={larga} />);
    const full = completa(container);
    expect(full.getByText("Receta #218")).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      full.queryByRole("link", { name: "Receta #218" }),
    ).not.toBeInTheDocument();
  });

  it("un nivel sin href es texto, sin enlace", () => {
    const { container } = render(<Breadcrumbs items={larga} />);
    const full = completa(container);
    expect(full.getByText("Recetas")).toBeInTheDocument();
    expect(
      full.queryByRole("link", { name: "Recetas" }),
    ).not.toBeInTheDocument();
  });

  it("no muestra nada con solo el inicio (o sin niveles)", () => {
    const { container, rerender } = render(
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }]} />,
    );
    expect(container).toBeEmptyDOMElement();
    rerender(<Breadcrumbs items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  describe("teléfono", () => {
    it("inicio como icono con nombre accesible, padre y actual; sin «…» si no hay niveles ocultos", () => {
      const { container } = render(<Breadcrumbs items={corta} />);
      const phone = telefono(container);
      const home = phone.getByRole("link", { name: "Inicio" });
      expect(home).toHaveAttribute("href", "/");
      expect(home).toHaveAttribute("title", "Inicio");
      expect(home.querySelector("svg")).not.toBeNull();
      expect(phone.getByRole("link", { name: "Pacientes" })).toHaveAttribute(
        "title",
        "Pacientes",
      );
      expect(phone.getByText("#197")).toHaveAttribute("aria-current", "page");
      expect(
        phone.queryByRole("button", { name: "Mostrar más" }),
      ).not.toBeInTheDocument();
    });

    it("acepta otro icono para el inicio", () => {
      const { container } = render(
        <Breadcrumbs items={corta} homeIcon={<span data-testid="logo" />} />,
      );
      const home = telefono(container).getByRole("link", { name: "Inicio" });
      expect(within(home).getByTestId("logo")).toBeInTheDocument();
    });

    it("pliega los niveles del medio en «…» y los lista en un menú", () => {
      const { container } = render(<Breadcrumbs items={larga} />);
      const phone = telefono(container);
      expect(phone.queryByText("Pacientes")).not.toBeInTheDocument();
      expect(phone.getByText("Recetas")).toBeInTheDocument();
      expect(phone.getByText("Receta #218")).toHaveAttribute(
        "aria-current",
        "page",
      );

      const more = phone.getByRole("button", { name: "Mostrar más" });
      expect(more).toHaveAttribute("aria-haspopup", "menu");
      expect(more).toHaveAttribute("aria-expanded", "false");
      fireEvent.click(more);
      expect(more).toHaveAttribute("aria-expanded", "true");

      const menu = phone.getByRole("menu");
      expect(more).toHaveAttribute("aria-controls", menu.id);
      const opciones = within(menu).getAllByRole("menuitem");
      expect(opciones.map((o) => o.textContent)).toEqual([
        "Pacientes",
        "MARÍA DE LOS ÁNGELES HUAMANTICA",
      ]);
      expect(opciones[0]).toHaveAttribute("href", "/pacientes");
      expect(opciones[0]).toHaveFocus();
    });

    it("en el menú, un nivel sin href es texto deshabilitado", () => {
      const { container } = render(
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Receta #5" },
            { label: "Ojo derecho", href: "/recetas/5/od" },
            { label: "Medidas" },
          ]}
        />,
      );
      const phone = telefono(container);
      fireEvent.click(phone.getByRole("button", { name: "Mostrar más" }));
      const item = phone.getByRole("menuitem", { name: "Receta #5" });
      expect(item).toHaveAttribute("aria-disabled", "true");
      expect(item).not.toHaveAttribute("href");
    });

    it("el menú se cierra con Escape (vuelve el foco), clic fuera y al elegir", () => {
      const { container } = render(
        <>
          <Breadcrumbs items={larga} linkComponent={RouterLink} />
          <p>Fuera</p>
        </>,
      );
      const phone = telefono(container);
      const more = phone.getByRole("button", { name: "Mostrar más" });

      fireEvent.click(more);
      fireEvent.keyDown(document, { key: "Escape" });
      expect(phone.queryByRole("menu")).not.toBeInTheDocument();
      expect(more).toHaveFocus();
      expect(more).toHaveAttribute("aria-expanded", "false");

      fireEvent.click(more);
      fireEvent.mouseDown(screen.getByText("Fuera"));
      expect(phone.queryByRole("menu")).not.toBeInTheDocument();

      fireEvent.click(more);
      fireEvent.click(phone.getByRole("menuitem", { name: "Pacientes" }));
      expect(navegar).toHaveBeenCalledWith("/pacientes");
      expect(phone.queryByRole("menu")).not.toBeInTheDocument();
    });

    it("el menú se cierra si cambian los niveles (la app navegó)", () => {
      const { container, rerender } = render(<Breadcrumbs items={larga} />);
      const phone = telefono(container);
      fireEvent.click(phone.getByRole("button", { name: "Mostrar más" }));
      expect(phone.getByRole("menu")).toBeInTheDocument();
      rerender(
        <Breadcrumbs
          items={[
            larga[0],
            larga[1],
            { label: "Editar", href: "/e" },
            larga[4],
          ]}
        />,
      );
      expect(phone.queryByRole("menu")).not.toBeInTheDocument();
    });

    it("flechas, Inicio y Fin recorren el menú", () => {
      const { container } = render(<Breadcrumbs items={larga} />);
      const phone = telefono(container);
      fireEvent.keyDown(phone.getByRole("button", { name: "Mostrar más" }), {
        key: "ArrowDown",
      });
      const [primera, segunda] = phone.getAllByRole("menuitem");
      expect(primera).toHaveFocus();
      fireEvent.keyDown(primera, { key: "ArrowDown" });
      expect(segunda).toHaveFocus();
      fireEvent.keyDown(segunda, { key: "ArrowDown" });
      expect(primera).toHaveFocus();
      fireEvent.keyDown(primera, { key: "End" });
      expect(segunda).toHaveFocus();
      fireEvent.keyDown(segunda, { key: "Home" });
      expect(primera).toHaveFocus();
    });

    it("con collapse={false} solo está la ruta completa, también en el teléfono", () => {
      const { container } = render(
        <Breadcrumbs items={larga} collapse={false} />,
      );
      expect(container.querySelector('[data-variant="compact"]')).toBeNull();
      expect(completa(container).getAllByRole("listitem")).toHaveLength(5);
      expect(
        screen.queryByRole("button", { name: "Mostrar más" }),
      ).not.toBeInTheDocument();
    });
  });

  it("textos en inglés con UiLocaleProvider y cambiables con labels", () => {
    const { container, rerender } = render(
      <UiLocaleProvider locale="en">
        <Breadcrumbs items={larga} />
      </UiLocaleProvider>,
    );
    expect(
      screen.getByRole("navigation", { name: "Breadcrumbs" }),
    ).toBeInTheDocument();
    expect(
      telefono(container).getByRole("button", { name: "Show more" }),
    ).toBeInTheDocument();

    rerender(
      <Breadcrumbs
        items={larga}
        labels={{ navigation: "Ruta", showMore: "Ver niveles" }}
      />,
    );
    expect(
      screen.getByRole("navigation", { name: "Ruta" }),
    ).toBeInTheDocument();
    expect(
      telefono(container).getByRole("button", { name: "Ver niveles" }),
    ).toBeInTheDocument();
  });
});
