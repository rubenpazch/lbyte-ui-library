import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import AppShell, { type AppShellProps } from "./AppShell";
import Breadcrumbs from "@rubenpazch/breadcrumbs";
import Button from "@rubenpazch/button";
import DataTable from "@rubenpazch/data-table";
import IconButton from "@rubenpazch/icon-button";
import {
  CoinsHandIcon,
  DocumentIcon,
  HomeIcon,
  InfoIcon,
  NotificationIcon,
  SettingsIcon,
  UsersIcon,
} from "@rubenpazch/icons";
import PageHeader from "@rubenpazch/page-header";
import SegmentedControl from "@rubenpazch/segmented-control";
import { UiThemeProvider, useUiTheme, type UiTheme } from "@rubenpazch/shared";
import SidebarUser from "@rubenpazch/sidebar-user";
import Switch from "@rubenpazch/switch";
import { useToast } from "@rubenpazch/toast";

const secciones: AppShellProps["sections"] = [
  {
    items: [
      { label: "Inicio", href: "#/", icon: <HomeIcon /> },
      { label: "Clientes", href: "#/clientes", icon: <UsersIcon /> },
    ],
  },
  {
    title: "Ventas",
    items: [
      {
        label: "Cobros",
        href: "#/cobros",
        icon: <CoinsHandIcon />,
        badge: 2,
      },
      {
        label: "Comprobantes",
        icon: <DocumentIcon />,
        children: [
          { label: "Boletas", href: "#/boletas" },
          { label: "Facturas", href: "#/facturas" },
        ],
      },
    ],
  },
];

const abajo: AppShellProps["bottomSections"] = [
  {
    items: [
      { label: "Configuración", href: "#/ajustes", icon: <SettingsIcon /> },
      { label: "Ayuda", href: "#/ayuda", icon: <InfoIcon /> },
    ],
  },
];

const usuario: AppShellProps["sidebarFooter"] = ({ collapsed }) => (
  <SidebarUser
    name="Ana Quispe"
    detail="Administradora"
    collapsed={collapsed}
    onOpenProfile={() => {}}
    onSignOut={() => {}}
  />
);

const cobros = [
  { id: 1, cliente: "Bodega Rosario", vence: "05/01/2027", monto: "S/ 120.00" },
  { id: 2, cliente: "Óptica Central", vence: "08/01/2027", monto: "S/ 350.00" },
  { id: 3, cliente: "Club Deportivo", vence: "12/01/2027", monto: "S/ 89.90" },
];

const Tabla = () => (
  <DataTable
    caption="Cobros por vencer"
    rows={cobros}
    getRowId={(fila) => fila.id}
    columns={[
      { key: "cliente", header: "Cliente" },
      { key: "vence", header: "Vence", hideBelow: "sm" },
      { key: "monto", header: "Monto", align: "right" },
    ]}
  />
);

const Pagina = () => (
  <>
    <PageHeader
      title="Cobros"
      subtitle="Lo que vence este mes"
      actions={<Button variant="contained">Nuevo cobro</Button>}
    />
    <Tabla />
  </>
);

/**
 * Es la raíz de un panel de administración: menú, cabecera, avisos y contenido. La app le pasa las
 * secciones y la ruta actual; AppShell resuelve el celular (☰), el menú contraído, el foco y los
 * mensajes de `useToast()`.
 *
 * **¿AppShell o Sidebar?** `Sidebar` es solo el menú lateral, y AppShell lo lleva dentro: todo lo del
 * menú (`collapsePosition`, `storageKey`, `bottomSections`…) se pasa igual. Usa `Sidebar` suelto solo
 * si la estructura de la página es tuya.
 *
 * Las historias comparten el mismo menú y cambian una cosa cada vez. Abre una para verla a
 * pantalla completa y cambia sus props en **Controls**.
 */
const meta: Meta<typeof AppShell> = {
  title: "Navegación/AppShell",
  component: AppShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    brand: <strong>L BYTE · Cobros</strong>,
    brandCollapsed: <strong>LB</strong>,
    currentPath: "#/cobros",
    sections: secciones,
    bottomSections: abajo,
    sidebarFooter: usuario,
    children: <Pagina />,
  },
  argTypes: {
    sidebarColor: { control: "color" },
    ...Object.fromEntries(
      [
        "brand",
        "brandCollapsed",
        "sections",
        "bottomSections",
        "sidebarFooter",
        "headerActions",
        "subheader",
        "children",
        "linkComponent",
        "bottomNav",
      ].map((prop) => [prop, { control: false }]),
    ),
  },
  decorators: [
    // En la página de documentación, cada historia va en su propio marco.
    (Story, { viewMode }) =>
      viewMode === "docs" ? (
        <div
          style={{
            height: 560,
            overflow: "auto",
            contain: "layout",
            border: "1px solid var(--lb-color-border)",
          }}
        >
          <Story />
        </div>
      ) : (
        <Story />
      ),
  ],
};
export default meta;

type Story = StoryObj<typeof AppShell>;

const enCelular: Story["globals"] = {
  viewport: { value: "mobile1", isRotated: false },
};
/** El navegador de las pruebas no siempre toma el ancho de la historia. */
const esCelular = () => window.innerWidth < 768;

/** Lo mínimo: secciones, ruta actual, título y contenido. */
export const Ejemplo: Story = {
  args: {
    title: "Cobros",
    bottomSections: undefined,
    sidebarFooter: undefined,
  },
};

const PanelCompleto = (props: AppShellProps) => {
  const [ruta, setRuta] = useState("#/cobros");
  // En la app esto es el `Link` del router: `linkComponent={Link}`.
  const [Enlace] = useState(
    () =>
      function Enlace(p: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
        return (
          <a
            {...p}
            onClick={(e) => {
              e.preventDefault();
              p.onClick?.(e);
              if (p.href) setRuta(p.href);
            }}
          />
        );
      },
  );
  const nombre =
    [...secciones, ...abajo!]
      .flatMap((s) => s.items.flatMap((i) => [i, ...(i.children ?? [])]))
      .find((i) => i.href === ruta)?.label ?? "Inicio";
  return (
    <AppShell
      {...props}
      currentPath={ruta}
      linkComponent={Enlace}
      subheader={
        <div style={{ padding: "var(--lb-space-2) var(--lb-space-6)" }}>
          {" "}
          <Breadcrumbs
            linkComponent={Enlace}
            items={[{ label: "Inicio", href: "#/" }, { label: nombre }]}
          />
        </div>
      }
    >
      <PageHeader title={nombre} />
      <Tabla />
    </AppShell>
  );
};

/**
 * Un panel como los de las apps: submenús, opciones de la persona al fondo, usuario con "Cerrar
 * sesión", migas de pan fijas y acciones en la cabecera. El menú navega de verdad.
 */
export const PanelCompletoConNavegacion: Story = {
  name: "Panel completo",
  args: {
    headerActions: (
      <IconButton quiet icon={<NotificationIcon />} tooltip="Notificaciones" />
    ),
  },
  render: (args) => <PanelCompleto {...args} />,
  play: async ({ canvasElement }) => {
    if (esCelular()) return;
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("link", { name: "Clientes" }));
    await expect(
      c.getByRole("heading", { name: "Clientes" }),
    ).toBeInTheDocument();
    await expect(c.getByRole("link", { name: "Clientes" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

/**
 * Sin `title` ni `headerActions` no hay cabecera en escritorio: el título va en la página y la
 * sesión, al pie del menú. En el celular queda solo el ☰.
 */
export const SinCabecera: Story = {};

/**
 * `defaultCollapsed` lo abre contraído y `storageKey` recuerda lo que elija la persona. Con
 * `collapsePosition="top"` el botón queda junto al logo, lejos de "Cerrar sesión".
 */
export const MenuContraido: Story = {
  name: "Menú contraído",
  args: { defaultCollapsed: true, collapsePosition: "top" },
  play: async ({ canvasElement }) => {
    if (esCelular()) return;
    const c = within(canvasElement);
    const boton = c.getByRole("button", { name: /expandir|expand/i });
    await userEvent.click(boton);
    await expect(
      c.getByRole("button", { name: /contraer|colapsar|collapse/i }),
    ).toBeInTheDocument();
  },
};

/** El menú con el color entero de la marca: el texto pasa a claro u oscuro para leerse. */
export const ColorDeLaMarca: Story = {
  args: { sidebarTone: "solid", sidebarColor: "#1E3A8A" },
};

/** Solo un tinte de la marca, para paneles donde el menú no debe pesar. */
export const TinteDeLaMarca: Story = {
  args: { sidebarTone: "subtle", sidebarColor: "#1E3A8A" },
};

const TEMAS: { value: UiTheme; label: string }[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Auto" },
];

const SelectorTema = () => {
  const { theme, setTheme, resolvedContrast, setContrast } = useUiTheme();
  return (
    <div style={{ display: "grid", gap: "var(--lb-space-3)" }}>
      <SegmentedControl
        aria-label="Tema"
        size="sm"
        fullWidth
        options={TEMAS}
        value={theme}
        onChange={setTheme}
      />
      <Switch
        size="sm"
        label="Alto contraste"
        checked={resolvedContrast === "more"}
        onChange={(alto) => setContrast(alto ? "more" : "normal")}
      />
    </div>
  );
};

/**
 * Tema oscuro y alto contraste al pie del menú, con `UiThemeProvider`. Lo elegido se recuerda en el
 * navegador. En esta historia manda su selector, no los botones "Tema" y "Contraste" de Storybook.
 */
export const TemaYContraste: Story = {
  name: "Tema y alto contraste",
  // Cambia el tema de todo el documento: fuera de la página de documentación, que junta varias.
  tags: ["!autodocs"],
  args: {
    sidebarFooter: ({ collapsed }) => (
      <>
        {!collapsed && <SelectorTema />}
        <SidebarUser name="Ana Quispe" collapsed={collapsed} />
      </>
    ),
  },
  render: (args) => (
    <UiThemeProvider
      defaultTheme="light"
      defaultContrast="normal"
      storageKey="historia-app-shell-tema"
    >
      <AppShell {...args} />
    </UiThemeProvider>
  ),
  play: async ({ canvasElement }) => {
    if (esCelular()) return;
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("radio", { name: "Oscuro" }));
    await expect(document.documentElement.dataset.theme).toBe("dark");
    await userEvent.click(c.getByRole("radio", { name: "Claro" }));
    await expect(document.documentElement.dataset.theme).toBe("light");
  },
};

/**
 * Al cambiar de pantalla, solo el contenido muestra la carga: el menú y la cabecera no se mueven y
 * los hijos siguen montados, atenuados.
 */
export const Cargando: Story = {
  args: { title: "Cobros", loading: true },
  // Lo atenuado no se puede usar mientras carga: WCAG 1.4.3 no le pide contraste.
  parameters: {
    a11y: {
      config: { rules: [{ id: "color-contrast", enabled: false }] },
    },
  },
};

const ConAvisos = () => {
  const toast = useToast();
  return (
    <>
      <PageHeader title="Cobros" />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Button
          variant="contained"
          onClick={() => toast.exito("Cobro registrado")}
        >
          Registrar cobro
        </Button>
        <Button
          variant="outlined"
          onClick={() => toast.error("No se pudo enviar el comprobante")}
        >
          Enviar comprobante
        </Button>
      </div>
    </>
  );
};

/**
 * AppShell ya trae el proveedor de avisos: cualquier componente de adentro llama a `useToast()` y
 * el mensaje sale bajo la cabecera, sin tapar el menú.
 */
export const Mensajes: Story = {
  args: { title: "Cobros", children: <ConAvisos /> },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Registrar cobro" }));
    await expect(await c.findByText("Cobro registrado")).toBeInTheDocument();
  },
};

/** `maxWidth="none"` para tablas anchas; `md` para formularios. Por defecto `lg` (72rem). */
export const AnchoCompleto: Story = { args: { maxWidth: "none" } };

/** En el celular el menú se abre con ☰, y se cierra con Escape, al tocar fuera o al elegir. */
export const EnElCelular: Story = {
  name: "En el celular",
  globals: enCelular,
  args: { title: "Cobros" },
  play: async ({ canvasElement }) => {
    if (!esCelular()) return;
    const c = within(canvasElement);
    const abrir = c.getByRole("button", { name: /abrir menú|open menu/i });
    await userEvent.click(abrir);
    await waitFor(() => expect(abrir).toHaveAttribute("aria-expanded", "true"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(abrir).toHaveAttribute("aria-expanded", "false"),
    );
  },
};

/** La barra de abajo lleva las secciones principales y «Más» abre el menú completo. */
export const ConBarraInferior: Story = {
  name: "Con barra inferior (celular)",
  globals: enCelular,
  args: {
    title: "Cobros",
    bottomNav: {
      items: [
        { label: "Inicio", href: "#/", icon: <HomeIcon /> },
        { label: "Clientes", href: "#/clientes", icon: <UsersIcon /> },
        { label: "Cobros", href: "#/cobros", icon: <CoinsHandIcon /> },
      ],
    },
  },
};
