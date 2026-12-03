/**
 * Criterio de aceptación de docs/textos-e-idiomas.md: una app envuelta en
 * <UiLocaleProvider locale="en"> no muestra ni anuncia ningún texto en castellano,
 * sin pasar ni una prop de texto. Se prueba con los componentes que más textos
 * propios tienen, abiertos y con sus estados (carga, vacío, resumen…).
 */
import React from "react";
import { render } from "@testing-library/react";
import {
  AppShell,
  DataTable,
  DatePicker,
  Drawer,
  FileUpload,
  ImageViewer,
  Modal,
  PageHeader,
  Pagination,
  PhoneInput,
  SidebarUser,
  Tabs,
  UiLocaleProvider,
  uiMessagesEn,
  uiMessagesEs,
} from "../src";

// Textos del diccionario que cambian entre idiomas (los iguales, como "DNI", no cuentan)
const textosEs = new Set<string>();
for (const [seccion, textos] of Object.entries(uiMessagesEs)) {
  for (const [clave, texto] of Object.entries(
    textos as Record<string, string>,
  )) {
    const enIngles = (uiMessagesEn as Record<string, Record<string, string>>)[
      seccion
    ][clave];
    if (texto !== enIngles && !/\{\w+\}/.test(texto)) textosEs.add(texto);
  }
}

/** Todo lo que se ve o se anuncia: texto, aria-label, title, placeholder y alt. */
const textosVisibles = (raiz: HTMLElement) => {
  const textos = new Set<string>();
  const caminante = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (caminante.nextNode()) {
    const t = caminante.currentNode.textContent?.trim();
    if (t) textos.add(t);
  }
  raiz
    .querySelectorAll("[aria-label],[title],[placeholder],[alt]")
    .forEach((el) => {
      for (const atributo of ["aria-label", "title", "placeholder", "alt"]) {
        const v = el.getAttribute(atributo)?.trim();
        if (v) textos.add(v);
      }
    });
  return textos;
};

const enCastellano = (raiz: HTMLElement) =>
  [...textosVisibles(raiz)].filter((t) => textosEs.has(t));

const Pantalla = () => (
  <AppShell
    sections={[{ items: [{ label: "Home", href: "/", icon: null }] }]}
    currentPath="/"
    loading
    bottomNav={{ items: [{ label: "Home", href: "/", icon: null }] }}
    sidebarFooter={({ collapsed }) => (
      <SidebarUser
        name="Ana Quispe"
        collapsed={collapsed}
        onSignOut={() => {}}
      />
    )}
  >
    <PageHeader
      title="Patients"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Patients" }]}
      back={{ href: "/" }}
    />
    <Tabs tabs={[{ id: "a", label: "A", content: "A" }]} />
    <DataTable
      caption="Patients"
      columns={[{ key: "name", header: "Name" }]}
      rows={[]}
    />
    <DataTable
      caption="Loading"
      columns={[{ key: "name", header: "Name" }]}
      rows={[]}
      loading
    />
    <Pagination
      count={5}
      page={2}
      totalCount={230}
      pageSize={50}
      compactOnMobile
    />
    <FileUpload
      label="Attachments"
      value={[new File(["x"], "a.pdf", { type: "application/pdf" })]}
      onChange={() => {}}
    />
    <DatePicker value="" onChange={() => {}} required />
    <PhoneInput
      value="912"
      country="PE"
      onChange={() => {}}
      onCountryChange={() => {}}
    />
    <Drawer isOpen onClose={() => {}} title="Filters">
      Filters
    </Drawer>
    <Modal open onClose={() => {}} title="Edit">
      Edit
    </Modal>
  </AppShell>
);

describe("UiLocaleProvider en inglés", () => {
  it("no deja ningún texto en castellano", () => {
    render(
      <UiLocaleProvider locale="en">
        <Pantalla />
        <ImageViewer
          images={[{ caption: "Photo 1" }, { caption: "Photo 2" }]}
          onClose={() => {}}
          onDownload={() => {}}
        />
      </UiLocaleProvider>,
    );
    expect(enCastellano(document.body)).toEqual([]);
  });

  it("sin proveedor, los mismos componentes quedan en castellano", () => {
    render(<Pantalla />);
    // Control: la prueba anterior detectaría textos si los hubiera
    expect(enCastellano(document.body).length).toBeGreaterThan(5);
  });
});
