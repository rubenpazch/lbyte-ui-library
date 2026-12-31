import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import type { SidebarProps } from "./Sidebar";
import {
  HomeIcon,
  DocumentIcon,
  CoinsHandIcon,
  UsersIcon,
  SettingsIcon,
  PresentationChartIcon,
} from "@rubenpazch/icons";
/**
 * El menú lateral, solo. En un panel usa `AppShell`, que lo lleva dentro y suma la cabecera con ☰,
 * los avisos y el contenido; sus props del menú son estas mismas.
 */
const meta: Meta<typeof Sidebar> = {
  title: "Navegación/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
};
export default meta;

const Demo = ({ collapsePosition }: Pick<SidebarProps, "collapsePosition">) => {
  const [path, setPath] = useState("/obligaciones");
  const sections = [
    {
      title: "General",
      items: [
        {
          label: "Inicio",
          href: "#/",
          icon: <HomeIcon />,
          onClick: () => setPath("/"),
        },
        {
          label: "Obligaciones",
          href: "#/obligaciones",
          icon: <DocumentIcon />,
          badge: 3,
          active: path === "/obligaciones",
          onClick: () => setPath("/obligaciones"),
        },
        {
          label: "Cobros",
          href: "#/cobros",
          icon: <CoinsHandIcon />,
          active: path === "/cobros",
          onClick: () => setPath("/cobros"),
        },
      ],
    },
    {
      title: "Gestión",
      items: [
        {
          label: "Reportes",
          icon: <PresentationChartIcon />,
          children: [
            { label: "Mensual", href: "#/reportes/mensual" },
            { label: "Anual", href: "#/reportes/anual" },
          ],
        },
        { label: "Usuarios", href: "#/usuarios", icon: <UsersIcon /> },
        { label: "Configuración", href: "#/config", icon: <SettingsIcon /> },
      ],
    },
  ];
  return (
    <div
      style={{
        display: "flex",
        height: 560,
        border: "1px solid var(--lb-color-border)",
      }}
    >
      <Sidebar
        sections={sections}
        brand={<strong>L BYTE · Finanzas</strong>}
        brandCollapsed={<strong>LB</strong>}
        footer={<small>Ruben Paz</small>}
        storageKey="storybook-sidebar"
        collapsePosition={collapsePosition}
      />
      <div style={{ padding: 24 }}>Página: {path}</div>
    </div>
  );
};

export const Ejemplo: StoryObj<typeof Sidebar> = { render: () => <Demo /> };

/** El botón para colapsar arriba, junto al logo; el pie queda solo para el usuario. */
export const ColapsarArriba: StoryObj<typeof Sidebar> = {
  render: () => <Demo collapsePosition="top" />,
};

/** `bottomSections`: las opciones de la persona abajo, siempre a la vista. */
export const OpcionesAbajo: StoryObj<typeof Sidebar> = {
  render: () => (
    <div style={{ display: "flex", height: 520 }}>
      <Sidebar
        brand={<strong>Óptica</strong>}
        brandCollapsed={<strong>Ó</strong>}
        currentPath="#/ayuda"
        sections={[
          {
            items: [
              { label: "Inicio", href: "#/", icon: <HomeIcon /> },
              { label: "Pacientes", href: "#/pacientes", icon: <UsersIcon /> },
              { label: "Recetas", href: "#/recetas", icon: <DocumentIcon /> },
            ],
          },
        ]}
        bottomSections={[
          {
            items: [
              {
                label: "Configuración",
                href: "#/configuracion",
                icon: <SettingsIcon />,
              },
              {
                label: "Ayuda",
                href: "#/ayuda",
                icon: <PresentationChartIcon />,
              },
            ],
          },
        ]}
      />
    </div>
  ),
};

/** `tone` con el color de la marca: tinte suave, color entero y un color claro (texto oscuro). */
export const Fondos: StoryObj<typeof Sidebar> = {
  parameters: {
    a11y: {
      config: {
        rules: [
          // "solid" usa el color exacto de la marca, con texto blanco desde 3:1
          // (docs/temas-y-accesibilidad.md). Cuatro menús juntos solo ocurren aquí.
          { id: "color-contrast", enabled: false },
          { id: "landmark-unique", enabled: false },
        ],
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: 24, height: 480 }}>
      {(
        [
          ["default", "#EC6820"],
          ["subtle", "#EC6820"],
          ["solid", "#EC6820"],
          ["solid", "#EAB308"],
        ] as const
      ).map(([tone, toneColor]) => (
        <Sidebar
          key={`${tone}${toneColor}`}
          tone={tone}
          toneColor={toneColor}
          brand={<strong>Óptica</strong>}
          brandCollapsed={<strong>Ó</strong>}
          currentPath="#/pacientes"
          sections={[
            {
              title: "General",
              items: [
                { label: "Inicio", href: "#/", icon: <HomeIcon /> },
                {
                  label: "Pacientes",
                  href: "#/pacientes",
                  icon: <UsersIcon />,
                  badge: 3,
                },
                {
                  label: "Recetas",
                  href: "#/recetas",
                  icon: <DocumentIcon />,
                  badge: 8,
                },
              ],
            },
          ]}
          bottomSections={[
            {
              items: [
                {
                  label: "Configuración",
                  icon: <SettingsIcon />,
                  children: [{ label: "General", href: "#/config" }],
                },
              ],
            },
          ]}
          footer={<small>Ana Quispe</small>}
        />
      ))}
    </div>
  ),
};
