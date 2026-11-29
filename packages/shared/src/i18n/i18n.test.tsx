import React from "react";
import { render, screen } from "@testing-library/react";
import {
  UiLocaleProvider,
  useUiLocale,
  useUiMessages,
  formatMessage,
  getUiMessages,
  uiMessagesEs as es,
  uiMessagesEn as en,
} from "./index";

const Cerrar = ({ labels }: { labels?: { close?: string } }) => {
  const t = useUiMessages("drawer", labels);
  return <button aria-label={t.close} />;
};

const Locale = () => {
  const { locale, intlLocale } = useUiLocale();
  return (
    <p>
      {locale}|{intlLocale}
    </p>
  );
};

describe("UiLocaleProvider", () => {
  it("defaults to Spanish and es-PE without a provider", () => {
    render(
      <>
        <Cerrar />
        <Locale />
      </>,
    );
    expect(screen.getByRole("button", { name: "Cerrar" })).toBeInTheDocument();
    expect(screen.getByText("es|es-PE")).toBeInTheDocument();
  });

  it("switches to English and en-US", () => {
    render(
      <UiLocaleProvider locale="en">
        <Cerrar />
        <Locale />
      </UiLocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
    expect(screen.getByText("en|en-US")).toBeInTheDocument();
  });

  it("accepts a custom Intl locale", () => {
    render(
      <UiLocaleProvider locale="en" intlLocale="en-GB">
        <Locale />
      </UiLocaleProvider>,
    );
    expect(screen.getByText("en|en-GB")).toBeInTheDocument();
  });

  it("applies priority: labels > provider messages > dictionary", () => {
    render(
      <UiLocaleProvider locale="en" messages={{ drawer: { close: "Dismiss" } }}>
        <Cerrar />
        <Cerrar labels={{ close: "Hide panel" }} />
        <Cerrar labels={{ close: undefined }} />
      </UiLocaleProvider>,
    );
    expect(screen.getAllByRole("button", { name: "Dismiss" })).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: "Hide panel" }),
    ).toBeInTheDocument();
  });
});

describe("dictionaries", () => {
  // Same sections and keys in both languages (TypeScript also enforces it)
  it("en has exactly the same keys as es", () => {
    for (const section of Object.keys(es) as (keyof typeof es)[]) {
      expect(Object.keys(en[section]).sort()).toEqual(
        Object.keys(es[section]).sort(),
      );
    }
  });

  it("keeps the same placeholders in both languages", () => {
    const marcadores = (t: string) => (t.match(/\{\w+\}/g) ?? []).sort();
    for (const section of Object.keys(es) as (keyof typeof es)[]) {
      for (const [key, value] of Object.entries(es[section])) {
        const enValue = (en[section] as Record<string, string>)[key];
        expect([section, key, marcadores(enValue)]).toEqual([
          section,
          key,
          marcadores(value),
        ]);
      }
    }
  });

  it("getUiMessages returns a full dictionary", () => {
    expect(getUiMessages("en").pagination.next).toBe("Next page");
    expect(getUiMessages().pagination.next).toBe("Página siguiente");
  });
});

describe("formatMessage", () => {
  it("replaces placeholders and keeps unknown ones", () => {
    expect(formatMessage("Página {page} de {total}", { page: 2 })).toBe(
      "Página 2 de {total}",
    );
    expect(formatMessage("{name}: {size} MB", { name: "a.pdf", size: 3 })).toBe(
      "a.pdf: 3 MB",
    );
  });
});
