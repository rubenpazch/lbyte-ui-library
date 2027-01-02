import { createElement } from "react";
import { Preview } from "@storybook/react";
import { UiLocaleProvider, type UiLocale } from "@rubenpazch/shared";
import "@rubenpazch/tokens/tokens.css";
import "@rubenpazch/tokens/reset.css";
import "@rubenpazch/tokens/base.css";
import "./historias.css";
import { PaginaComponente } from "./PaginaComponente";

const preview: Preview = {
  parameters: {
    docs: { page: PaginaComponente },
    options: {
      storySort: { order: ["Empezar", "Sistema de diseño", "*"] },
    },
    // Un fallo de accesibilidad hace fallar la prueba de la historia (pnpm historias).
    a11y: { test: "error" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  // Selector de idioma en la barra: cada componente se ve en castellano o en inglés
  // con UiLocaleProvider (docs/textos-e-idiomas.md).
  globalTypes: {
    locale: {
      description: "Idioma de los textos de la librería",
      toolbar: {
        title: "Idioma",
        icon: "globe",
        items: [
          { value: "es", title: "Castellano (es-PE)" },
          { value: "en", title: "English (en-US)" },
        ],
        dynamicTitle: true,
      },
    },
    tema: {
      description: "Tema claro u oscuro (data-theme)",
      toolbar: {
        title: "Tema",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Claro" },
          { value: "dark", title: "Oscuro" },
        ],
        dynamicTitle: true,
      },
    },
    contraste: {
      description: "Contraste normal o alto (data-contrast)",
      toolbar: {
        title: "Contraste",
        icon: "contrast",
        items: [
          { value: "normal", title: "Contraste normal" },
          { value: "more", title: "Alto contraste" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { locale: "es", tema: "light", contraste: "normal" },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = context.globals.tema;
      document.documentElement.dataset.contrast = context.globals.contraste;
      return createElement(
        UiLocaleProvider,
        { locale: (context.globals.locale ?? "es") as UiLocale },
        createElement(Story),
      );
    },
  ],
};

export default preview;
