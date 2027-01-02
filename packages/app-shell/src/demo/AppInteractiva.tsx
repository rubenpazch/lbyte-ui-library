import React, { useState } from "react";
import PageHeader from "@rubenpazch/page-header";
import { UiThemeProvider } from "@rubenpazch/shared";
import SidebarUser, { type SidebarUserProps } from "@rubenpazch/sidebar-user";
import AppShell, { type AppShellProps } from "../AppShell";

type Secciones = NonNullable<AppShellProps["sections"]>;

const nada = () => {};

/** La ruta decide qué está activo: se quitan los `active` fijos de las historias sin navegación. */
const sinActivo = (secciones: Secciones = []): Secciones =>
  secciones.map((s) => ({
    ...s,
    items: s.items.map((item) => ({ ...item, active: undefined })),
  }));

const nombreDe = (secciones: Secciones, ruta: string): string =>
  secciones
    .flatMap((s) => s.items)
    .flatMap((item) => [item, ...(item.children ?? [])])
    .find((item) => item.href === ruta)?.label ?? "Inicio";

interface Props extends AppShellProps {
  persona: SidebarUserProps;
  /** Tema inicial; lo que se elija en "Mi cuenta" se recuerda aparte para cada uno. */
  tema?: "light" | "dark";
  /** Contenido propio de una ruta; las demás muestran su título. */
  contenido?: Record<string, React.ReactNode>;
}

/**
 * Solo para las historias: una app en pequeño, donde el menú y la barra inferior comparten la ruta.
 * No se publica.
 */
export default function AppInteractiva({
  persona,
  contenido,
  tema = "light",
  sections,
  bottomSections,
  ...args
}: Props) {
  const [ruta, setRuta] = useState("#/");
  // Un solo componente de enlace para el menú y la barra, como el Link del router de la app.
  const [Enlace] = useState(
    () =>
      function Enlace({
        href,
        onClick,
        ...resto
      }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
        return (
          <a
            {...resto}
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onClick?.(e);
              setRuta(href ?? "#/");
            }}
          />
        );
      },
  );
  const menu = sinActivo(sections);
  const abajo = sinActivo(bottomSections);
  const titulo = nombreDe([...menu, ...abajo], ruta);
  return (
    <UiThemeProvider
      defaultTheme={tema}
      defaultContrast="normal"
      storageKey={`historia-app-interactiva-${tema}`}
    >
      <AppShell
        {...args}
        sections={menu}
        bottomSections={abajo}
        currentPath={ruta}
        linkComponent={Enlace}
        title={titulo}
        sidebarFooter={({ collapsed }) => (
          <SidebarUser
            panel
            onOpenProfile={nada}
            onSignOut={nada}
            {...persona}
            collapsed={collapsed}
          />
        )}
      >
        {contenido?.[ruta] ?? (
          <PageHeader title={titulo} subtitle="Contenido de la sección" />
        )}
      </AppShell>
    </UiThemeProvider>
  );
}
