import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { UiThemeProvider } from "@rubenpazch/shared";
import SidebarUser, { type SidebarUserProps } from "./SidebarUser";

expect.extend(toHaveNoViolations);

const montar = (props: Partial<SidebarUserProps> = {}, conTema = true) => {
  const pie = (
    <SidebarUser name="Ana Quispe" detail="Administradora" panel {...props} />
  );
  return render(
    conTema ? (
      <UiThemeProvider
        defaultTheme="light"
        defaultContrast="normal"
        storageKey="prueba-panel"
      >
        {pie}
      </UiThemeProvider>
    ) : (
      pie
    ),
  );
};
const fila = () => screen.getByRole("button", { name: /Ana Quispe/ });
const abrir = () => {
  fireEvent.click(fila());
  return within(screen.getByRole("dialog", { name: "Mi cuenta" }));
};

describe("SidebarUser: panel «Mi cuenta»", () => {
  beforeEach(() => localStorage.clear());

  it("el pie es una sola fila: «Cerrar sesión» está dentro del panel", () => {
    const onSignOut = jest.fn();
    montar({ onSignOut });
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(fila()).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(abrir().getByRole("button", { name: "Cerrar sesión" }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("cambia el tema y el contraste sin cerrarse", () => {
    montar();
    const panel = abrir();
    fireEvent.click(panel.getByRole("radio", { name: "Oscuro" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    fireEvent.click(panel.getByRole("switch", { name: "Alto contraste" }));
    expect(document.documentElement.dataset.contrast).toBe("more");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("al abrir, el foco va al tema elegido y no a la primera opción", () => {
    localStorage.setItem("prueba-panel", "dark|normal");
    montar();
    expect(abrir().getByRole("radio", { name: "Oscuro" })).toHaveFocus();
  });

  it("sin UiThemeProvider no ofrece el tema", () => {
    montar({ onSignOut: () => {} }, false);
    const panel = abrir();
    expect(panel.queryByRole("radio")).not.toBeInTheDocument();
    expect(panel.queryByRole("switch")).not.toBeInTheDocument();
  });

  it("lleva al perfil, muestra las opciones de la app y su contenido", () => {
    const onOpenProfile = jest.fn();
    const cambiar = jest.fn();
    montar({
      onOpenProfile,
      menuItems: [
        { label: "Cambiar contraseña", onSelect: cambiar },
        { label: "Mis datos", href: "/datos" },
      ],
      panelContent: <p>Sede Centro</p>,
    });
    let panel = abrir();
    expect(panel.getByText("Sede Centro")).toBeInTheDocument();
    expect(panel.getByRole("link", { name: "Mis datos" })).toHaveAttribute(
      "href",
      "/datos",
    );
    fireEvent.click(panel.getByRole("button", { name: "Cambiar contraseña" }));
    expect(cambiar).toHaveBeenCalledTimes(1);
    panel = abrir();
    fireEvent.click(panel.getByRole("button", { name: "Ver mi perfil" }));
    expect(onOpenProfile).toHaveBeenCalledTimes(1);
  });

  it("Escape lo cierra y devuelve el foco a la fila; un clic fuera también lo cierra", () => {
    montar({ onSignOut: () => {} });
    fila().focus();
    abrir();
    expect(screen.getByRole("dialog")).toContainElement(
      document.activeElement as HTMLElement,
    );
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(fila()).toHaveFocus();
    abrir();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("con la barra contraída lo abre el avatar, y no tiene problemas de accesibilidad", async () => {
    montar({ collapsed: true, onOpenProfile: () => {}, onSignOut: () => {} });
    abrir();
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations();
  });
});
