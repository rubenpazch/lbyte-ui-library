import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Sidebar from "@rubenpazch/sidebar";
import { HomeIcon, UsersIcon } from "@rubenpazch/icons";
import { UiThemeProvider } from "@rubenpazch/shared";
import { expect, userEvent, within } from "storybook/test";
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

/**
 * Con `panel`: el pie es una sola fila y abre al lado "Mi cuenta", con el perfil, el tema, el alto
 * contraste, las opciones de la app y "Cerrar sesión". Es el lugar recomendado para el tema. Cada app y cada caso: Navegación → Mi cuenta.
 */
export const ConPanel: Story = {
  // Cambia el tema de todo el documento: fuera de la página de documentación, que junta varias.
  tags: ["!autodocs"],
  args: { panel: true, onOpenProfile: () => {} },
  render: (args) => (
    <UiThemeProvider
      defaultTheme="light"
      defaultContrast="normal"
      storageKey="historia-sidebar-user-panel"
    >
      <div style={{ display: "flex", height: "100vh" }}>
        <Sidebar
          mobileOpen
          collapsePosition="top"
          brand={<strong>Óptica</strong>}
          brandCollapsed={<strong>Ó</strong>}
          sections={[
            {
              items: [
                { label: "Inicio", href: "#/", icon: <HomeIcon /> },
                {
                  label: "Pacientes",
                  href: "#/pacientes",
                  icon: <UsersIcon />,
                },
              ],
            },
          ]}
          footer={({ collapsed }) => (
            <SidebarUser
              {...args}
              collapsed={collapsed}
              menuItems={[{ label: "Cambiar contraseña", onSelect: () => {} }]}
            />
          )}
        />
      </div>
    </UiThemeProvider>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: /Ruben Paz/ }));
    const panel = within(canvasElement.ownerDocument.body).getByRole("dialog", {
      name: "Mi cuenta",
    });
    const r = panel.getBoundingClientRect();
    await expect(r.left).toBeGreaterThanOrEqual(0);
    await expect(r.top).toBeGreaterThanOrEqual(0);
    await expect(r.right).toBeLessThanOrEqual(window.innerWidth);
    await expect(r.bottom).toBeLessThanOrEqual(window.innerHeight);
  },
};
