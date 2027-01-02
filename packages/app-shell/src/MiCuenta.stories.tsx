import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import AppShell, { type AppShellProps } from "./AppShell";
import {
  BrandingIcon,
  BuildingIcon,
  CalendarIcon,
  DocumentIcon,
  EditIcon,
  EmailIcon,
  FileUpIcon,
  FootballIcon,
  HomeIcon,
  IdCardIcon,
  InfoIcon,
  ListIcon,
  LockIcon,
  LuggageIcon,
  SettingsIcon,
  ShieldCheckIcon,
  TrophyIcon,
  UserPlusIcon,
  UsersIcon,
} from "@rubenpazch/icons";
import PageHeader from "@rubenpazch/page-header";
import Select from "@rubenpazch/select";
import { UiLocaleProvider, UiThemeProvider } from "@rubenpazch/shared";
import SidebarUser, { type SidebarUserProps } from "@rubenpazch/sidebar-user";

type Args = AppShellProps & { persona: SidebarUserProps };

const nada = () => {};
const esCelular = () => window.innerWidth < 768;
const celular = { viewport: { value: "mobile1", isRotated: false } };

/** Abre el menú en el celular, y luego el panel; comprueba que quepa entero en la pantalla. */
const abrirPanel = async (lienzo: HTMLElement) => {
  const c = within(lienzo);
  if (esCelular())
    await userEvent.click(
      c.getByRole("button", { name: /^(abrir menú|más)$/i }),
    );
  const filas = lienzo.querySelectorAll<HTMLElement>(
    'aside button[aria-haspopup="dialog"]',
  );
  // `userEvent` toca aunque haya algo encima: se comprueba que la fila esté de verdad a la vista.
  await waitFor(() => {
    const f = filas[0].getBoundingClientRect();
    const encima = document.elementFromPoint(
      f.left + f.width / 2,
      f.top + f.height / 2,
    );
    return expect(filas[0].contains(encima)).toBe(true);
  });
  await userEvent.click(filas[0]);
  const panel = within(lienzo.ownerDocument.body).getByRole("dialog");
  const r = panel.getBoundingClientRect();
  await expect(r.left).toBeGreaterThanOrEqual(0);
  await expect(r.top).toBeGreaterThanOrEqual(0);
  await expect(r.right).toBeLessThanOrEqual(window.innerWidth);
  await expect(r.bottom).toBeLessThanOrEqual(window.innerHeight);
  return within(panel);
};

/**
 * El panel "Mi cuenta" (`SidebarUser` con `panel`) en cada app, con su menú y sus opciones reales, y
 * los casos límite. Cada historia lo abre sola: pulsa Escape o fuera para cerrarlo, y vuelve a
 * abrirlo desde la fila de la persona. El tema que elijas se aplica a todo.
 */
const meta: Meta<Args> = {
  title: "Navegación/Mi cuenta",
  component: AppShell as Meta<Args>["component"],
  // Cambian el tema de todo el documento: fuera de la página de documentación, que junta varias.
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
  args: {
    collapsePosition: "top",
    persona: { name: "Ana Quispe", onSignOut: nada },
    children: <PageHeader title="Inicio" subtitle="Contenido de la app" />,
  },
  render: ({ persona, ...args }) => (
    <UiThemeProvider
      defaultTheme="light"
      defaultContrast="normal"
      storageKey="historia-mi-cuenta"
    >
      <AppShell
        {...args}
        sidebarFooter={({ collapsed }) => (
          <SidebarUser panel {...persona} collapsed={collapsed} />
        )}
      />
    </UiThemeProvider>
  ),
  play: async ({ canvasElement }) => {
    await abrirPanel(canvasElement);
  },
};
export default meta;

type Story = StoryObj<Args>;

const menuOptica: AppShellProps["sections"] = [
  {
    items: [
      { label: "Inicio", href: "#/", icon: <HomeIcon />, active: true },
      { label: "Pacientes", href: "#/pacientes", icon: <UsersIcon /> },
      { label: "Recetas", href: "#/recetas", icon: <DocumentIcon /> },
    ],
  },
];

/** Óptica: "Ayuda" queda fija abajo, y el perfil ya es una pantalla. */
export const Optica: Story = {
  name: "App: Óptica",
  args: {
    brand: <strong>Óptica El Roble</strong>,
    brandCollapsed: <strong>ER</strong>,
    sections: menuOptica,
    bottomSections: [
      { items: [{ label: "Ayuda", href: "#/ayuda", icon: <InfoIcon /> }] },
    ],
    persona: {
      name: "Ana Quispe Mamani",
      detail: "Administradora",
      onOpenProfile: nada,
      onSignOut: nada,
    },
  },
};

/** Óptica con el menú del color de la marca: el panel conserva los colores de la página. */
export const OpticaConMarca: Story = {
  name: "App: Óptica, menú de color",
  args: { ...Optica.args, sidebarTone: "solid", sidebarColor: "#1f5f4a" },
};

/**
 * El mismo menú de color con el tema oscuro: la marca se apaga hacia el color de la página y la
 * opción activa es un velo, no un bloque blanco.
 */
export const OpticaConMarcaOscuro: Story = {
  name: "App: Óptica, menú de color en oscuro",
  args: { ...OpticaConMarca.args },
  render: ({ persona, ...args }) => (
    <UiThemeProvider
      defaultTheme="dark"
      defaultContrast="normal"
      storageKey="historia-mi-cuenta-oscuro"
    >
      <AppShell
        {...args}
        sidebarFooter={({ collapsed }) => (
          <SidebarUser panel {...persona} collapsed={collapsed} />
        )}
      />
    </UiThemeProvider>
  ),
};

/** Marca de color claro: texto oscuro sobre ella en el tema claro, y blanco en el oscuro. */
export const MarcaClara: Story = {
  name: "Caso: marca de color claro",
  args: { ...Optica.args, sidebarTone: "solid", sidebarColor: "#facc15" },
};

/** Marca de color vivo: la que más brillaba en el tema oscuro. */
export const MarcaViva: Story = {
  name: "Caso: marca de color vivo",
  args: { ...Optica.args, sidebarTone: "solid", sidebarColor: "#dc2626" },
};

const menuAuth: AppShellProps["sections"] = [
  {
    items: [{ label: "Inicio", href: "#/", icon: <HomeIcon />, active: true }],
  },
  {
    title: "Usuarios",
    items: [
      { label: "Listar usuarios", href: "#/usuarios", icon: <UsersIcon /> },
      { label: "Invitar usuario", href: "#/invitar", icon: <UserPlusIcon /> },
    ],
  },
  {
    title: "Organización",
    items: [
      { label: "Marca", href: "#/marca", icon: <BrandingIcon /> },
      { label: "Correos", href: "#/correos", icon: <EmailIcon /> },
    ],
  },
];

/**
 * Portal de acceso (auth-ui y el del hospital), administrador: "Cambiar contraseña" y "Seguridad"
 * pasan del menú al panel, y "Salir" ya no se repite en la cabecera.
 */
export const Acceso: Story = {
  name: "App: Portal de acceso, administrador",
  args: {
    brand: <strong>L BYTE</strong>,
    brandCollapsed: <strong>LB</strong>,
    sections: menuAuth,
    persona: {
      name: "Ana Quispe",
      detail: "ana.quispe@ejemplo.pe",
      onSignOut: nada,
      menuItems: [
        { label: "Cambiar contraseña", icon: <LockIcon />, onSelect: nada },
        { label: "Seguridad", icon: <ShieldCheckIcon />, onSelect: nada },
      ],
    },
  },
};

/** Portal de acceso, persona sin permisos: menú mínimo y las mismas opciones de cuenta. */
export const AccesoSinPermisos: Story = {
  name: "App: Portal de acceso, usuario",
  args: { ...Acceso.args, sections: menuAuth.slice(0, 1) },
};

/** Panel del club: muchas opciones en el menú, así que el pie debe ocupar poco. */
export const Club: Story = {
  name: "App: Club",
  args: {
    brand: <strong>Panel del club</strong>,
    brandCollapsed: <strong>PC</strong>,
    sections: [
      {
        items: [
          { label: "Resumen", href: "#/", icon: <HomeIcon />, active: true },
          { label: "Partidos", href: "#/partidos", icon: <FootballIcon /> },
          { label: "Plantel", href: "#/plantel", icon: <UsersIcon /> },
          { label: "Tabla", href: "#/tabla", icon: <ListIcon /> },
          { label: "Socios", href: "#/socios", icon: <IdCardIcon /> },
        ],
      },
      {
        title: "Catálogos",
        items: [
          { label: "Rivales", href: "#/rivales", icon: <FootballIcon /> },
          { label: "Competiciones", href: "#/copas", icon: <TrophyIcon /> },
          { label: "Temporadas", href: "#/temporadas", icon: <CalendarIcon /> },
          { label: "Equipos", href: "#/equipos", icon: <UsersIcon /> },
          { label: "Palmarés", href: "#/palmares", icon: <TrophyIcon /> },
        ],
      },
      {
        title: "Sitio",
        items: [
          {
            label: "Apariencia del sitio",
            href: "#/apariencia",
            icon: <BrandingIcon />,
          },
          { label: "Ajustes", href: "#/ajustes", icon: <SettingsIcon /> },
          { label: "Noticias", href: "#/noticias", icon: <EditIcon /> },
        ],
      },
    ],
    persona: {
      name: "Luis Huamán",
      detail: "Prensa",
      onOpenProfile: nada,
      onSignOut: nada,
    },
  },
};

/** Noticias (post-ui): un solo ítem en el menú y una persona sin rol ni perfil. */
export const Noticias: Story = {
  name: "App: Noticias",
  args: {
    brand: <strong>Noticias</strong>,
    brandCollapsed: <strong>N</strong>,
    sections: [
      {
        items: [
          {
            label: "Noticias",
            href: "#/",
            icon: <DocumentIcon />,
            active: true,
          },
        ],
      },
    ],
    persona: { name: "redaccion", onSignOut: nada },
  },
};

/** Gate 1, en inglés: los textos del panel siguen el idioma de `UiLocaleProvider`. */
export const Gate1: Story = {
  name: "App: Gate 1, en inglés",
  args: {
    brand: <strong>Gate 1 Perú</strong>,
    brandCollapsed: <strong>G1</strong>,
    sections: [
      {
        items: [
          { label: "Home", href: "#/", icon: <HomeIcon />, active: true },
        ],
      },
      {
        title: "Operations",
        items: [
          { label: "Departures", href: "#/departures", icon: <LuggageIcon /> },
          { label: "Import CSV", href: "#/imports", icon: <FileUpIcon /> },
        ],
      },
      {
        title: "Catalogs",
        items: [{ label: "Hotels", href: "#/hotels", icon: <BuildingIcon /> }],
      },
    ],
    persona: {
      name: "Carla Rojas",
      detail: "Operations",
      onOpenProfile: nada,
      onSignOut: nada,
    },
  },
  decorators: [
    (Historia) => (
      <UiLocaleProvider locale="en">
        <Historia />
      </UiLocaleProvider>
    ),
  ],
  play: async ({ canvasElement }) => {
    if (esCelular()) return;
    const panel = await abrirPanel(canvasElement);
    await expect(panel.getByRole("button", { name: "Sign out" })).toBeVisible();
  },
};

/** Trámite documentario del hospital: nombres y cargos largos, que bajan de línea en el panel. */
export const Hospital: Story = {
  name: "App: Trámite documentario",
  args: {
    brand: <strong>Trámite Documentario</strong>,
    brandCollapsed: <strong>TD</strong>,
    sections: [
      {
        items: [
          { label: "Dashboard", href: "#/", icon: <HomeIcon />, active: true },
          {
            label: "Trámites",
            icon: <DocumentIcon />,
            children: [
              { label: "Nuevo trámite", href: "#/nuevo" },
              { label: "Mis trámites", href: "#/mis" },
            ],
          },
          { label: "Áreas", href: "#/areas", icon: <BuildingIcon /> },
        ],
      },
    ],
    persona: {
      name: "María del Carmen Huallpayunca Choquehuanca",
      detail: "Jefatura de la Unidad de Estadística e Informática",
      onSignOut: nada,
    },
  },
};

const SEDES = [
  { value: "centro", label: "Librería Centro" },
  { value: "norte", label: "Librería Norte" },
];
const Empresa = () => {
  const [sede, setSede] = useState("centro");
  return (
    <Select
      label="Empresa"
      options={SEDES}
      value={sede}
      onChange={(valor: unknown) => setSede(String(valor))}
    />
  );
};

/** Plataforma (saas-ui): menú oscuro y, con `panelContent`, un contenido propio de la app. */
export const Plataforma: Story = {
  name: "App: Plataforma, con contenido propio",
  args: {
    brand: <strong>Plataforma</strong>,
    brandCollapsed: <strong>P</strong>,
    sidebarTone: "solid",
    sidebarColor: "#0f172a",
    sections: [
      {
        items: [
          { label: "Inicio", href: "#/", icon: <HomeIcon />, active: true },
          { label: "Ventas", href: "#/ventas", icon: <DocumentIcon /> },
          { label: "Cotizador", href: "#/cotizador", icon: <EditIcon /> },
          { label: "Usuarios", href: "#/usuarios", icon: <UsersIcon /> },
          { label: "Accesos", href: "#/accesos", icon: <ShieldCheckIcon /> },
        ],
      },
    ],
    persona: {
      name: "Ana Quispe",
      detail: "De la plataforma",
      onSignOut: nada,
      panelContent: <Empresa />,
      menuItems: [{ label: "Cambiar contraseña", onSelect: nada }],
    },
  },
};

/** Menú contraído: el avatar abre el mismo panel. */
export const Contraido: Story = {
  name: "Caso: menú contraído",
  args: { ...Optica.args, defaultCollapsed: true },
};

/** Celular: el panel sube sobre la fila, dentro del menú abierto. */
export const EnCelular: Story = {
  name: "Caso: celular",
  args: { ...Acceso.args },
  globals: celular,
};

/** Celular con nombre largo: el caso más alto en la pantalla más angosta. */
export const EnCelularLargo: Story = {
  name: "Caso: celular, nombre largo",
  args: { ...Hospital.args },
  globals: celular,
};

/**
 * Celular con barra inferior, como el club: "Más" abre el menú, y en su pie está "Mi cuenta". La
 * barra no cambia; el menú y el panel se abren por encima de ella.
 */
export const EnCelularConBarra: Story = {
  name: "Caso: celular, con barra inferior",
  args: {
    ...Club.args,
    bottomNav: {
      items: [
        { label: "Resumen", href: "#/", icon: <HomeIcon />, active: true },
        { label: "Partidos", href: "#/partidos", icon: <FootballIcon /> },
        { label: "Plantel", href: "#/plantel", icon: <UsersIcon /> },
      ],
    },
  },
  globals: celular,
  play: async ({ canvasElement }) => {
    const panel = await abrirPanel(canvasElement);
    const salir = panel.getByRole("button", { name: "Cerrar sesión" });
    const r = salir.getBoundingClientRect();
    // Nada lo tapa: ni la barra inferior ni el menú.
    await expect(
      salir.contains(
        document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2),
      ),
    ).toBe(true);
  },
};

/** Con foto en lugar de iniciales. */
export const ConFoto: Story = {
  name: "Caso: con foto",
  args: {
    ...Optica.args,
    persona: {
      name: "Ana Quispe",
      detail: "Administradora",
      onOpenProfile: nada,
      onSignOut: nada,
      avatar: (
        <img
          alt=""
          src={`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#8fb8de"/><circle cx="32" cy="25" r="12" fill="#fff"/><circle cx="32" cy="62" r="23" fill="#fff"/></svg>')}`}
        />
      ),
    },
  },
};

/** La app no usa `UiThemeProvider` (Gate 1 y el trámite documentario, hoy): el panel no ofrece tema. */
export const SinTema: Story = {
  name: "Caso: app sin tema oscuro",
  args: { ...Optica.args },
  render: ({ persona, ...args }) => (
    <AppShell
      {...args}
      sidebarFooter={({ collapsed }) => (
        <SidebarUser panel {...persona} collapsed={collapsed} />
      )}
    />
  ),
  play: async ({ canvasElement }) => {
    const panel = await abrirPanel(canvasElement);
    await expect(panel.queryByRole("radio")).not.toBeInTheDocument();
  },
};

/** Muchas opciones, una deshabilitada: si no cabe, el panel se desplaza por dentro. */
export const MuchasOpciones: Story = {
  name: "Caso: muchas opciones",
  args: {
    ...Optica.args,
    persona: {
      name: "Ana Quispe",
      detail: "Administradora",
      onOpenProfile: nada,
      onSignOut: nada,
      menuItems: [
        { label: "Cambiar contraseña", icon: <LockIcon />, onSelect: nada },
        { label: "Seguridad", icon: <ShieldCheckIcon />, onSelect: nada },
        { label: "Mis avisos", icon: <EmailIcon />, onSelect: nada },
        { label: "Mis datos", icon: <IdCardIcon />, href: "#/datos" },
        { label: "Exportar (pronto)", icon: <DocumentIcon />, disabled: true },
      ],
    },
  },
};
