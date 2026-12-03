import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { UiLocaleProvider } from "@rubenpazch/shared";
import SidebarUser from "./SidebarUser";

describe("SidebarUser", () => {
  it("muestra nombre, detalle e iniciales, y cierra sesión", () => {
    const onSignOut = jest.fn();
    render(
      <SidebarUser
        name="Ana María Quispe"
        detail="Administradora"
        onSignOut={onSignOut}
      />,
    );
    expect(screen.getByText("Ana María Quispe")).toBeInTheDocument();
    expect(screen.getByText("Administradora")).toBeInTheDocument();
    expect(screen.getByText("AQ")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });

  it("colapsado: solo avatar y botón con icono, con nombres accesibles", () => {
    render(
      <SidebarUser
        name="Ana Quispe"
        detail="Administradora"
        collapsed
        onSignOut={() => {}}
      />,
    );
    const boton = screen.getByRole("button", { name: "Cerrar sesión" });
    expect(boton).toHaveAttribute("title", "Cerrar sesión");
    expect(boton).not.toHaveTextContent("Cerrar sesión");
    expect(screen.getByTitle("Ana Quispe")).toBeInTheDocument();
    expect(screen.queryByText("Administradora")).not.toBeInTheDocument();
  });

  it("sin onSignOut no hay botón; una imagen propia reemplaza las iniciales", () => {
    render(
      <SidebarUser name="Ana Quispe" avatar={<img src="a.png" alt="" />} />,
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByText("AQ")).not.toBeInTheDocument();
  });

  it("toma los textos del idioma activo y acepta labels", () => {
    const { rerender } = render(
      <UiLocaleProvider locale="en">
        <SidebarUser name="Ana" onSignOut={() => {}} />
      </UiLocaleProvider>,
    );
    expect(
      screen.getByRole("button", { name: "Sign out" }),
    ).toBeInTheDocument();
    rerender(
      <UiLocaleProvider locale="en">
        <SidebarUser
          name="Ana"
          onSignOut={() => {}}
          labels={{ signOut: "Log out" }}
        />
      </UiLocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "Log out" })).toBeInTheDocument();
  });

  it("iniciales: una palabra da una letra, espacios de más no cuentan y sin nombre queda «?»", () => {
    const { rerender } = render(<SidebarUser name="  ana  " />);
    expect(screen.getByText("A")).toBeInTheDocument();
    rerender(<SidebarUser name="rosa  del   carmen" />);
    expect(screen.getByText("RC")).toBeInTheDocument();
    rerender(<SidebarUser name="" />);
    expect(screen.getByText("?")).toBeInTheDocument();
  });
});
