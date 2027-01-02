import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import type { AppShellProps } from "./AppShell";
import AppInteractiva from "./demo/AppInteractiva";
import Button from "@rubenpazch/button";
import PageHeader from "@rubenpazch/page-header";
import { useToast } from "@rubenpazch/toast";
import type { SidebarItem } from "@rubenpazch/sidebar";
import * as Apps from "./MiCuenta.stories";
import {
  ArrowLeftRightIcon,
  BankIcon,
  BuildingIcon,
  CalendarIcon,
  ClipboardListIcon,
  CreditCardIcon,
  DocumentIcon,
  EditIcon,
  FileUpIcon,
  FootballIcon,
  GlobeIcon,
  HomeIcon,
  ListIcon,
  LuggageIcon,
  PiggyBankIcon,
  PlusIcon,
  ReceiptIcon,
  TagIcon,
  UserPlusIcon,
  UsersIcon,
  WalletOpenIcon,
} from "@rubenpazch/icons";
import { UiLocaleProvider } from "@rubenpazch/shared";
import type { SidebarUserProps } from "@rubenpazch/sidebar-user";

type Args = AppShellProps & {
  persona: SidebarUserProps;
  tema?: "light" | "dark";
  contenido?: Record<string, React.ReactNode>;
};

const esCelular = () => window.innerWidth < 768;
const app = (historia: { args?: Partial<Args> }) => historia.args as Args;

/**
 * Cómo queda cada app en el celular con la barra inferior: el mismo menú de "Mi cuenta", con sus 3
 * o 4 secciones de uso diario en la barra y el resto en "Más". Se pueden usar: toca la barra, abre
 * "Más" y, en su pie, la persona. En una pantalla ancha la barra desaparece y queda el menú lateral.
 *
 * Hoy usan la barra finanzas y el panel del club; las demás son una propuesta.
 */
const meta: Meta<Args> = {
  title: "Navegación/Celular por app",
  component: AppInteractiva as Meta<Args>["component"],
  // Cambian el tema de todo el documento: fuera de la página de documentación, que junta varias.
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: (args) => <AppInteractiva {...args} />,
  // Recorre la barra entera y termina en la primera sección.
  play: async ({ canvasElement, args }) => {
    if (!esCelular() || !args.bottomNav) return;
    const enlaces = () =>
      within(
        canvasElement.querySelector<HTMLElement>("nav:last-of-type > ul")!
          .parentElement!,
      ).getAllByRole("link");
    for (const i of [...enlaces().keys(), 0]) {
      await userEvent.click(enlaces()[i]);
      await expect(enlaces()[i]).toHaveAttribute("aria-current", "page");
      // Ningún texto se corta en el teléfono más angosto.
      const texto = enlaces()[i].lastElementChild!;
      await waitFor(() =>
        expect(texto.scrollWidth).toBeLessThanOrEqual(texto.clientWidth),
      );
    }
  },
};
export default meta;

type Story = StoryObj<Args>;

const barraDe = (lienzo: HTMLElement) =>
  within(
    within(lienzo).getByRole("navigation", { name: "Secciones principales" }),
  );

/** Finanzas ya usa la barra: lo de cada día abajo, y créditos, servicios y categorías en "Más". */
export const Finanzas: Story = {
  name: "Finanzas (ya la usa)",
  args: {
    brand: <strong>Finanzas</strong>,
    brandCollapsed: <strong>F</strong>,
    sections: [
      {
        items: [
          { label: "Registrar gasto", href: "#/registrar", icon: <PlusIcon /> },
        ],
      },
      {
        items: [
          { label: "Resumen", href: "#/", icon: <HomeIcon /> },
          { label: "Mes", href: "#/mes", icon: <CalendarIcon /> },
          { label: "Gastos", href: "#/gastos", icon: <ReceiptIcon /> },
          { label: "Plan", href: "#/plan", icon: <PiggyBankIcon /> },
        ],
      },
      {
        title: "Ingresos",
        items: [
          { label: "Ingresos", href: "#/ingresos", icon: <WalletOpenIcon /> },
          {
            label: "Fuentes de ingreso",
            href: "#/fuentes",
            icon: <ArrowLeftRightIcon />,
          },
        ],
      },
      {
        title: "Compromisos",
        items: [
          {
            label: "Obligaciones",
            href: "#/obligaciones",
            icon: <ClipboardListIcon />,
          },
          { label: "Créditos", href: "#/creditos", icon: <BankIcon /> },
          { label: "Servicios", href: "#/servicios", icon: <GlobeIcon /> },
          {
            label: "Medios de pago",
            href: "#/medios",
            icon: <CreditCardIcon />,
          },
        ],
      },
      {
        title: "Ajustes",
        items: [
          { label: "Categorías", href: "#/categorias", icon: <TagIcon /> },
        ],
      },
    ],
    persona: { name: "Ana Quispe", detail: "ana.quispe@ejemplo.pe" },
    bottomNav: {
      items: [
        { label: "Resumen", href: "#/", icon: <HomeIcon /> },
        { label: "Mes", href: "#/mes", icon: <CalendarIcon /> },
        { label: "Registrar", href: "#/registrar", icon: <PlusIcon /> },
        { label: "Gastos", href: "#/gastos", icon: <ReceiptIcon /> },
      ],
    },
  },
};

/** El menú completo de finanzas, abierto desde "Más": se desplaza y la persona queda siempre abajo. */
export const FinanzasMenu: Story = {
  name: "Finanzas, menú abierto",
  args: { ...Finanzas.args },
  play: async ({ canvasElement }) => {
    if (!esCelular()) return;
    await userEvent.click(
      barraDe(canvasElement).getByRole("button", { name: "Más" }),
    );
    await expect(
      within(canvasElement).getByRole("button", { name: /Ana Quispe/ }),
    ).toBeVisible();
  },
};

/** "Mi cuenta" en finanzas: el tema, que hoy está suelto, va dentro del panel. */
export const FinanzasCuenta: Story = {
  name: "Finanzas, Mi cuenta",
  args: { ...Finanzas.args },
  play: async (contexto) => {
    if (!esCelular()) return;
    await FinanzasMenu.play!(contexto);
    await userEvent.click(
      within(contexto.canvasElement).getByRole("button", {
        name: /Ana Quispe/,
      }),
    );
    await expect(
      within(document.body).getByRole("dialog", { name: "Mi cuenta" }),
    ).toBeVisible();
  },
};

export const FinanzasOscuro: Story = {
  name: "Finanzas, en oscuro",
  args: { ...Finanzas.args, tema: "dark" },
};

export const Optica: Story = {
  name: "Óptica",
  args: {
    ...app(Apps.Optica),
    bottomNav: {
      items: [
        { label: "Inicio", href: "#/", icon: <HomeIcon /> },
        { label: "Pacientes", href: "#/pacientes", icon: <UsersIcon /> },
        { label: "Recetas", href: "#/recetas", icon: <DocumentIcon /> },
      ],
    },
  },
};

/** Con el menú del color de la marca, la barra lo sigue. */
export const OpticaConMarca: Story = {
  name: "Óptica, menú de color",
  args: {
    ...Optica.args,
    sidebarTone: "solid",
    sidebarColor: "#1f5f4a",
  },
};

/** El portal de acceso, para quien administra. Un usuario sin permisos no necesita la barra. */
export const Acceso: Story = {
  name: "Portal de acceso",
  args: {
    ...app(Apps.Acceso),
    bottomNav: {
      items: [
        { label: "Inicio", href: "#/", icon: <HomeIcon /> },
        { label: "Usuarios", href: "#/usuarios", icon: <UsersIcon /> },
        { label: "Invitar", href: "#/invitar", icon: <UserPlusIcon /> },
      ],
    },
  },
};

/** Ya usa la barra. */
export const Club: Story = {
  name: "Club (ya la usa)",
  args: {
    ...app(Apps.Club),
    bottomNav: {
      items: [
        { label: "Resumen", href: "#/", icon: <HomeIcon /> },
        { label: "Partidos", href: "#/partidos", icon: <FootballIcon /> },
        { label: "Plantel", href: "#/plantel", icon: <UsersIcon /> },
        {
          label: "Tabla",
          href: "#/tabla",
          icon: <ListIcon />,
        },
      ],
    },
  },
};

/** Una sola sección: la barra no aporta nada, y queda el botón ☰ de la cabecera. */
export const Noticias: Story = {
  name: "Noticias (sin barra)",
  args: { ...app(Apps.Noticias) },
};

export const Gate1: Story = {
  name: "Gate 1, en inglés",
  args: {
    ...app(Apps.Gate1),
    bottomNav: {
      items: [
        { label: "Home", href: "#/", icon: <HomeIcon /> },
        { label: "Departures", href: "#/departures", icon: <LuggageIcon /> },
        { label: "Import", href: "#/imports", icon: <FileUpIcon /> },
      ],
    },
  },
  decorators: [
    (Historia) => (
      <UiLocaleProvider locale="en">
        <Historia />
      </UiLocaleProvider>
    ),
  ],
};

export const Hospital: Story = {
  name: "Trámite documentario",
  args: {
    ...app(Apps.Hospital),
    bottomNav: {
      items: [
        { label: "Inicio", href: "#/", icon: <HomeIcon /> },
        {
          label: "Mis trámites",
          href: "#/mis",
          icon: <DocumentIcon />,
          badge: 4,
        },
        { label: "Áreas", href: "#/areas", icon: <BuildingIcon /> },
      ],
    },
  },
};

/** Menú oscuro con cuatro secciones y "Más": el máximo que cabe. */
export const Plataforma: Story = {
  name: "Plataforma",
  args: {
    ...app(Apps.Plataforma),
    bottomNav: {
      items: [
        { label: "Inicio", href: "#/", icon: <HomeIcon /> },
        { label: "Ventas", href: "#/ventas", icon: <DocumentIcon /> },
        { label: "Cotizador", href: "#/cotizador", icon: <EditIcon /> },
        { label: "Usuarios", href: "#/usuarios", icon: <UsersIcon /> },
      ],
    },
  },
};

/** Todas las opciones del club, en el orden de su menú. */
const todas = (app(Apps.Club).sections ?? []).flatMap((s) => s.items);

/**
 * Aunque la app pase todo su menú a la barra, entran las 4 primeras y "Más". Las demás están en el
 * menú, que se desplaza por dentro con la persona siempre a la vista; si estás en una de ellas, se
 * marca "Más". Por eso conviene poner primero lo que se usa cada día.
 */
export const MuchasOpciones: Story = {
  name: "Caso: muchas opciones",
  args: {
    ...app(Apps.Club),
    bottomNav: {
      items: todas.map(({ label, href, icon }: SidebarItem) => ({
        label,
        href,
        icon,
      })),
    },
  },
  play: async ({ canvasElement }) => {
    if (!esCelular()) return;
    const c = within(canvasElement);
    const barra = within(
      c.getByRole("navigation", { name: "Secciones principales" }),
    );
    await expect(barra.getAllByRole("link")).toHaveLength(4);
    await userEvent.click(barra.getByRole("button", { name: "Más" }));
    await userEvent.click(c.getByRole("link", { name: "Palmarés" }));
    await expect(barra.getByRole("button", { name: "Más" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

const Gastos = () => {
  const toast = useToast();
  return (
    <>
      <PageHeader
        title="Gastos"
        actions={
          <Button
            variant="contained"
            onClick={() =>
              toast.exito("Gasto registrado", {
                action: {
                  label: "Deshacer",
                  onClick: () => toast.info("Gasto quitado"),
                },
              })
            }
          >
            Registrar
          </Button>
        }
      />
      <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {Array.from({ length: 24 }, (_, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "var(--lb-space-3) 0",
              borderBottom: "1px solid var(--lb-color-border)",
            }}
          >
            <span>Gasto {i + 1}</span>
            <span>S/ {(12.5 * (i + 1)).toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </>
  );
};
const conGastos = { "#/": <Gastos /> };

/** Lista larga: al llegar al final, la última fila queda por encima de la barra, no detrás. */
export const PaginaLarga: Story = {
  name: "Caso: página larga",
  args: { ...Finanzas.args, contenido: conGastos },
  play: async ({ canvasElement }) => {
    if (!esCelular()) return;
    const ultima = within(canvasElement).getByText("Gasto 24");
    window.scrollTo(0, document.documentElement.scrollHeight);
    const barra = barraDe(canvasElement).getAllByRole("list")[0];
    await waitFor(() =>
      expect(ultima.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        barra.getBoundingClientRect().top,
      ),
    );
  },
};

/** El aviso sale arriba y la barra sigue abajo: no se estorban. */
export const AvisoConBarra: Story = {
  name: "Caso: aviso con la barra",
  args: { ...Finanzas.args, contenido: conGastos },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Registrar" }));
    await expect(await c.findByText("Gasto registrado")).toBeVisible();
  },
};

/** Mientras carga una sección, la barra sigue activa para ir a otra. */
export const Cargando: Story = {
  name: "Caso: cargando",
  args: { ...Finanzas.args, loading: true },
  // Lo atenuado no se puede usar mientras carga: WCAG 1.4.3 no le pide contraste.
  parameters: {
    a11y: { config: { rules: [{ id: "color-contrast", enabled: false }] } },
  },
};

/** En tableta ya no hay barra: vuelve el menú lateral, con las mismas opciones. */
export const Tableta: Story = {
  name: "Caso: tableta",
  args: { ...Finanzas.args },
  globals: { viewport: { value: "tablet", isRotated: false } },
};
