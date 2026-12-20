import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import SidebarUser from "./SidebarUser";

describe("SidebarUser: abrir el perfil", () => {
  it("con onOpenProfile, el avatar y el nombre son un botón al perfil", () => {
    const onOpenProfile = jest.fn();
    const onSignOut = jest.fn();
    render(
      <SidebarUser
        name="admin"
        detail="admin@optica.com"
        onOpenProfile={onOpenProfile}
        onSignOut={onSignOut}
      />,
    );
    const perfil = screen.getByRole("button", { name: /admin@optica\.com/ });
    expect(perfil).toHaveAttribute("title", "Ver mi perfil");
    fireEvent.click(perfil);
    expect(onOpenProfile).toHaveBeenCalledTimes(1);
    expect(onSignOut).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });

  it("colapsado: el avatar abre el perfil y el nombre queda como nombre accesible", () => {
    const onOpenProfile = jest.fn();
    render(
      <SidebarUser
        name="admin@optica.com"
        collapsed
        onOpenProfile={onOpenProfile}
        onSignOut={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "admin@optica.com" }));
    expect(onOpenProfile).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Cerrar sesión" }),
    ).toBeInTheDocument();
  });

  it("sin onOpenProfile el nombre no es un botón", () => {
    render(<SidebarUser name="admin" detail="admin@optica.com" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
