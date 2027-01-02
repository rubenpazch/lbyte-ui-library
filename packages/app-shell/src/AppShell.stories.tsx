import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import AppShell, { type AppShellProps } from "./AppShell";
import AppInteractiva from "./demo/AppInteractiva";
import Breadcrumbs from "@rubenpazch/breadcrumbs";
import Button from "@rubenpazch/button";
import DataTable from "@rubenpazch/data-table";
import Drawer from "@rubenpazch/drawer";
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
import { UiThemeProvider } from "@rubenpazch/shared";
import SidebarUser from "@rubenpazch/sidebar-user";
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

/**
 * Tema oscuro y alto contraste en el panel «Mi cuenta» (`SidebarUser` con `panel`), con `UiThemeProvider`. Lo elegido se recuerda en el
 * navegador. En esta historia manda su selector, no los botones "Tema" y "Contraste" de Storybook.
 */
export const TemaYContraste: Story = {
  name: "Tema y alto contraste",
  // Cambia el tema de todo el documento: fuera de la página de documentación, que junta varias.
  tags: ["!autodocs"],
  args: {
    sidebarFooter: ({ collapsed }) => (
      <SidebarUser panel name="Ana Quispe" collapsed={collapsed} />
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
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /Ana Quispe/ }),
    );
    // El panel se abre en un portal: fuera del lienzo de la historia.
    const c = within(canvasElement.ownerDocument.body);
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
  const [abierto, setAbierto] = useState(false);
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
          onClick={() =>
            toast.error(
              "No se pudo enviar el comprobante: el servicio no responde. El cobro sí quedó guardado; vuelve a enviarlo en unos minutos.",
              { title: "Comprobante sin enviar" },
            )
          }
        >
          Enviar comprobante
        </Button>
        <Button
          variant="outlined"
          onClick={() =>
            toast.aviso("El cobro se anuló", {
              action: {
                label: "Deshacer",
                onClick: () => toast.info("El cobro sigue activo"),
              },
            })
          }
        >
          Anular cobro
        </Button>
        <Button variant="outlined" onClick={() => setAbierto(true)}>
          Abrir panel
        </Button>
      </div>
      <Tabla />
      <Drawer
        open={abierto}
        onClose={() => setAbierto(false)}
        title="Nuevo cobro"
      >
        <Button
          variant="contained"
          onClick={() => toast.exito("Cobro guardado")}
        >
          Guardar
        </Button>
      </Drawer>
    </>
  );
};

/**
 * AppShell ya trae el proveedor de avisos: cualquier componente de adentro llama a `useToast()`. El
 * mensaje sale en una franja de borde a borde sobre la cabecera: no empuja el contenido ni tapa el
 * menú. Prueba los cuatro botones, y contrae el menú con un aviso a la vista.
 */
export const Mensajes: Story = {
  args: { title: "Cobros", children: <ConAvisos /> },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const tabla = c.getByRole("table");
    const antes = tabla.getBoundingClientRect().top;
    await userEvent.click(c.getByRole("button", { name: "Registrar cobro" }));
    const aviso = (await c.findByText("Cobro registrado")).closest(
      '[role="status"]',
    )!;
    await expect(tabla.getBoundingClientRect().top).toBe(antes);
    const columna = canvasElement
      .querySelector("main")!
      .getBoundingClientRect();
    await expect(aviso.getBoundingClientRect().left).toBe(columna.left);
    await expect(aviso.getBoundingClientRect().width).toBe(columna.width);
  },
};

/** Un error largo con título, que se queda más tiempo para poder leerlo. */
export const MensajeDeError: Story = {
  name: "Mensajes: error largo",
  args: { ...Mensajes.args },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(
      c.getByRole("button", { name: "Enviar comprobante" }),
    );
    await expect(await c.findByRole("alert")).toBeVisible();
  },
};

/** Con un panel abierto, el aviso queda encima y se puede cerrar sin cerrar el panel. */
export const MensajeSobreUnPanel: Story = {
  name: "Mensajes: sobre un panel abierto",
  args: { ...Mensajes.args },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Abrir panel" }));
    await userEvent.click(await c.findByRole("button", { name: "Guardar" }));
    const texto = await c.findByText("Cobro guardado");
    await waitFor(() => {
      const r = texto.getBoundingClientRect();
      const encima = document.elementFromPoint(
        r.left + 4,
        r.top + r.height / 2,
      );
      return expect(texto.contains(encima)).toBe(true);
    });
  },
};

/** En el celular, el botón del aviso baja de línea y el texto usa todo el ancho. */
export const MensajeEnCelular: Story = {
  name: "Mensajes: celular, con acción",
  args: { ...Mensajes.args },
  globals: enCelular,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Anular cobro" }));
    await expect(
      await c.findByRole("button", { name: "Deshacer" }),
    ).toBeVisible();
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

/** El menú y la barra inferior comparten el color de la marca, la opción activa y las insignias. */
export const ConBarraInferiorDeMarca: Story = {
  name: "Con barra inferior y color de la marca (celular)",
  globals: enCelular,
  args: {
    ...ConBarraInferior.args,
    sidebarTone: "solid",
    sidebarColor: "#1f5f4a",
  },
};

/**
 * Úsala como en el teléfono: la barra y el menú comparten la sección activa; si vas desde "Más" a una
 * que no está en la barra, se marca "Más". En "Cobros" puedes lanzar avisos, y en el pie del menú está
 * "Mi cuenta", con el tema. Con `sidebarTone` y `sidebarColor` cambias el color de los dos.
 */
export const BarraInteractiva: Story = {
  name: "Barra inferior interactiva (celular)",
  // Cambia el tema de todo el documento: fuera de la página de documentación, que junta varias.
  tags: ["!autodocs"],
  globals: enCelular,
  args: {
    bottomNav: {
      items: [
        { label: "Inicio", href: "#/", icon: <HomeIcon /> },
        { label: "Clientes", href: "#/clientes", icon: <UsersIcon /> },
        {
          label: "Cobros",
          href: "#/cobros",
          icon: <CoinsHandIcon />,
          badge: 2,
        },
      ],
    },
    sidebarColor: "#1f5f4a",
  },
  argTypes: {
    sidebarTone: {
      control: "inline-radio",
      options: ["default", "subtle", "solid"],
    },
    sidebarColor: { control: "color" },
  },
  render: (args) => (
    <AppInteractiva
      {...args}
      persona={{ name: "Ana Quispe", detail: "Administradora" }}
      contenido={{ "#/cobros": <ConAvisos /> }}
    />
  ),
  play: async ({ canvasElement }) => {
    if (!esCelular()) return;
    const c = within(canvasElement);
    const barra = within(
      c.getByRole("navigation", { name: "Secciones principales" }),
    );
    await userEvent.click(barra.getByRole("link", { name: /Clientes/ }));
    await expect(barra.getByRole("link", { name: /Clientes/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    // Una sección que no está en la barra: se marca "Más", y el menú se cierra solo.
    const mas = barra.getByRole("button", { name: "Más" });
    await userEvent.click(mas);
    await userEvent.click(c.getByRole("link", { name: "Ayuda" }));
    await expect(mas).toHaveAttribute("aria-current", "page");
    await userEvent.click(barra.getByRole("link", { name: /Inicio/ }));
  },
};
