import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Sidebar from "@rubenpazch/sidebar";
import { HomeIcon, UsersIcon } from "@rubenpazch/icons";
import SidebarUser from "./SidebarUser";

const meta: Meta<typeof SidebarUser> = {
  title: "Navegación/SidebarUser",
  component: SidebarUser,
  tags: ["autodocs"],
  args: {
    name: "Ruben Paz",
    detail: "Administrador",
    onSignOut: () => {},
  },
};
export default meta;

type Story = StoryObj<typeof SidebarUser>;

/** Ancho: avatar, nombre, rol y el botón con texto. */
export const Ancho: Story = {
  render: (args) => (
    <div style={{ width: 224, padding: 12 }}>
      <SidebarUser {...args} />
    </div>
  ),
};

/** Colapsado: solo el avatar y el botón con icono (el nombre queda para lectores de pantalla). */
export const Colapsado: Story = {
  args: { collapsed: true },
  render: (args) => (
    <div style={{ width: 68, padding: 12 }}>
      <SidebarUser {...args} />
    </div>
  ),
};

/** En el pie de Sidebar: colapsa y expande la barra con el botón del pie. */
export const EnLaBarra: Story = {
  render: (args) => (
    <div style={{ display: "flex", height: 480 }}>
      <Sidebar
        brand={<strong>L BYTE</strong>}
        brandCollapsed={<strong>LB</strong>}
        sections={[
          {
            items: [
              { label: "Inicio", href: "#/", icon: <HomeIcon /> },
              { label: "Usuarios", href: "#/usuarios", icon: <UsersIcon /> },
            ],
          },
        ]}
        footer={({ collapsed }) => (
          <SidebarUser {...args} collapsed={collapsed} />
        )}
      />
    </div>
  ),
};

/** Con `menuItems`: la fila abre hacia arriba un menú con las opciones de la persona. */
export const ConMenu: Story = {
  render: (args) => (
    <div style={{ display: "flex", height: 480 }}>
      <Sidebar
        brand={<strong>Óptica</strong>}
        brandCollapsed={<strong>Ó</strong>}
        sections={[
          {
            items: [
              { label: "Inicio", href: "#/", icon: <HomeIcon /> },
              { label: "Pacientes", href: "#/pacientes", icon: <UsersIcon /> },
            ],
          },
        ]}
        footer={({ collapsed }) => (
          <SidebarUser
            {...args}
            collapsed={collapsed}
            menuItems={[
              { label: "Mi perfil", onSelect: () => {} },
              { label: "Configuración", onSelect: () => {} },
            ]}
          />
        )}
      />
    </div>
  ),
};
