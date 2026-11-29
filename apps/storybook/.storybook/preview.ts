import { createElement } from "react";
import { Preview } from "@storybook/react";
import { UiLocaleProvider, type UiLocale } from "@rubenpazch/shared";
import "@rubenpazch/tokens/tokens.css";
import "@rubenpazch/tokens/base.css";
import "./tailwind.css";

const preview: Preview = {
  parameters: {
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
  },
  initialGlobals: { locale: "es" },
  decorators: [
    (Story, context) =>
      createElement(
        UiLocaleProvider,
        { locale: (context.globals.locale ?? "es") as UiLocale },
        createElement(Story),
      ),
  ],
};

export default preview;
