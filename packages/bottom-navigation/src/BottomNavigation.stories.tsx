import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "storybook/test";
import BottomNavigation from "./BottomNavigation";
import {
  HomeIcon,
  CalendarIcon,
  UsersIcon,
  ListIcon,
  MenuIcon,
} from "@rubenpazch/icons";

const meta: Meta<typeof BottomNavigation> = {
  title: "Navegación/BottomNavigation",
  component: BottomNavigation,
  tags: ["autodocs"],
  globals: { viewport: { value: "mobile1", isRotated: false } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          'Barra inferior del celular con 3 a 5 secciones. Dentro de un panel, pásala a `AppShell` con `bottomNav` (agrega "Más", que abre el menú).',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof BottomNavigation>;

/** Estado fijo: cuatro secciones, una con insignia, y "Más". */
export const Panel: Story = {
  args: {
    currentPath: "/partidos",
    hideFrom: "never",
    items: [
      { label: "Resumen", href: "/", icon: <HomeIcon /> },
      { label: "Partidos", href: "/partidos", icon: <CalendarIcon /> },
      { label: "Plantel", href: "/plantel", icon: <UsersIcon /> },
      { label: "Tabla", href: "/tabla", icon: <ListIcon />, badge: 2 },
      { label: "Más", icon: <MenuIcon />, onClick: () => {} },
    ],
  },
};

const SECCIONES = [
  { label: "Resumen", icon: <HomeIcon /> },
  { label: "Partidos", icon: <CalendarIcon /> },
  { label: "Plantel", icon: <UsersIcon /> },
  { label: "Tabla", icon: <ListIcon /> },
];

/**
 * Tócala: cambia de sección, y la insignia de "Tabla" desaparece al visitarla. Con los controles
 * `tone` y `toneColor` pruebas el color de la marca. Con el menú completo: AppShell → "Barra inferior
 * interactiva".
 */
export const Interactiva: Story = {
  args: { hideFrom: "never", tone: "default", toneColor: "#1f5f4a" },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["default", "subtle", "solid"],
    },
    toneColor: { control: "color" },
    items: { table: { disable: true } },
  },
  render: function Interactiva(args) {
    const [seccion, setSeccion] = useState("Resumen");
    const [nuevos, setNuevos] = useState(2);
    return (
      <div style={{ minHeight: "100vh", padding: "var(--lb-space-4)" }}>
        <h1 style={{ margin: 0, fontSize: "var(--lb-font-size-h2)" }}>
          {seccion}
        </h1>
        <BottomNavigation
          {...args}
          items={SECCIONES.map((s) => ({
            ...s,
            active: s.label === seccion,
            badge: s.label === "Tabla" && nuevos > 0 ? nuevos : undefined,
            onClick: () => {
              setSeccion(s.label);
              if (s.label === "Tabla") setNuevos(0);
            },
          }))}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const tabla = c.getByRole("button", { name: /Tabla/ });
    await expect(within(tabla).getByText("2")).toBeInTheDocument();
    await userEvent.click(tabla);
    await expect(c.getByRole("heading", { name: "Tabla" })).toBeVisible();
    await expect(tabla).toHaveAttribute("aria-current", "page");
    await expect(within(tabla).queryByText("2")).not.toBeInTheDocument();
    await userEvent.click(c.getByRole("button", { name: "Resumen" }));
  },
};

/** Con un tinte de la marca, como el menú con `sidebarTone="subtle"`. */
export const Tinte: Story = {
  args: { ...Panel.args, tone: "subtle", toneColor: "#1f5f4a" },
};

/** Del color de la marca, como el menú con `sidebarTone="solid"`. En oscuro se apaga igual. */
export const ColorDeLaMarca: Story = {
  args: { ...Panel.args, tone: "solid", toneColor: "#1f5f4a" },
};

/** Marca de color claro: el texto pasa a oscuro solo. */
export const MarcaClara: Story = {
  args: { ...Panel.args, tone: "solid", toneColor: "#facc15" },
};

/** Tres opciones: el mínimo. Con menos, mejor sin barra. */
export const TresOpciones: Story = {
  args: { ...Panel.args, items: Panel.args!.items!.slice(0, 3) },
};

/** Insignias: un número, uno grande y un aviso corto. Más largo que eso no cabe. */
export const Insignias: Story = {
  args: {
    ...Panel.args,
    items: [
      { label: "Resumen", href: "/", icon: <HomeIcon /> },
      {
        label: "Partidos",
        href: "/partidos",
        icon: <CalendarIcon />,
        badge: 3,
      },
      { label: "Plantel", href: "/plantel", icon: <UsersIcon />, badge: "99+" },
      { label: "Tabla", href: "/tabla", icon: <ListIcon />, badge: "!" },
    ],
  },
};

/** Un texto que no cabe se corta con "…": usa una palabra corta. */
export const TextoLargo: Story = {
  args: {
    ...Panel.args,
    items: [
      { label: "Resumen", href: "/", icon: <HomeIcon /> },
      {
        label: "Partidos amistosos",
        href: "/partidos",
        icon: <CalendarIcon />,
      },
      { label: "Plantel", href: "/plantel", icon: <UsersIcon /> },
      { label: "Tabla de posiciones", href: "/tabla", icon: <ListIcon /> },
      { label: "Más", icon: <MenuIcon />, onClick: () => {} },
    ],
  },
};
