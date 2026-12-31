import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties, ReactNode } from "react";
import { Grid, Inline, Stack } from "@rubenpazch/layout";
import Text, { Heading } from "@rubenpazch/text";
import type { TextSize } from "@rubenpazch/text";
import { duration, fontSize, radius, space, zIndex } from "@rubenpazch/tokens";

/**
 * Los fundamentos de la librería: letra, color, espacio, forma, sombra, foco, movimiento y capas.
 * Las muestras se pintan con los tokens reales, así que siguen el tema y el contraste de la barra de
 * Storybook. Cuándo usar cada uno: `docs/SISTEMA-DE-DISENO.md` de `@rubenpazch/ui`.
 */
const meta: Meta = {
  title: "Sistema de diseño/Fundamentos",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div
        style={{
          padding: "var(--lb-space-6)",
          background: "var(--lb-color-background)",
          color: "var(--lb-color-foreground)",
          fontFamily: "var(--lb-font-sans)",
        }}
      >
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj;

function Seccion({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <Stack as="section" gap={3}>
      <Heading level={3}>{titulo}</Heading>
      {children}
    </Stack>
  );
}

function Nombre({ token, nota }: { token: string; nota?: string }) {
  return (
    <div>
      <Text as="div" size="xs" mono wrap="break">
        {token}
      </Text>
      {nota && (
        <Text as="div" size="xs" tone="muted">
          {nota}
        </Text>
      )}
    </div>
  );
}

const PAPELES: Array<{
  papel: string;
  size: TextSize;
  weight: "regular" | "medium" | "semibold";
  ejemplo: string;
  caps?: boolean;
  muted?: boolean;
  numeric?: boolean;
}> = [
  {
    papel: "Título de portada",
    size: "3xl",
    weight: "semibold",
    ejemplo: "Atención sin colas",
  },
  {
    papel: "Título de página",
    size: "2xl",
    weight: "semibold",
    ejemplo: "Recetas de marzo",
  },
  {
    papel: "Título de sección",
    size: "xl",
    weight: "semibold",
    ejemplo: "Datos del paciente",
  },
  {
    papel: "Título de modal",
    size: "lg",
    weight: "semibold",
    ejemplo: "Anular la venta",
  },
  {
    papel: "Título de tarjeta",
    size: "md",
    weight: "semibold",
    ejemplo: "Caja de hoy",
  },
  {
    papel: "Cifra destacada",
    size: "2xl",
    weight: "semibold",
    ejemplo: "S/ 1,284.50",
    numeric: true,
  },
  {
    papel: "Lectura larga",
    size: "md",
    weight: "regular",
    ejemplo: "La orden queda lista en tres días hábiles.",
  },
  {
    papel: "Texto de la interfaz",
    size: "sm",
    weight: "regular",
    ejemplo: "Ana Quispe tiene 2 recetas activas.",
  },
  {
    papel: "Etiqueta de campo",
    size: "sm",
    weight: "medium",
    ejemplo: "Fecha de entrega",
  },
  {
    papel: "Ayuda",
    size: "xs",
    weight: "regular",
    ejemplo: "Ocho dígitos, sin puntos",
    muted: true,
  },
  {
    papel: "Cabecera de tabla",
    size: "xs",
    weight: "semibold",
    ejemplo: "Vencimiento",
    caps: true,
    muted: true,
  },
];

/** Qué tamaño y peso lleva cada texto. */
export const Letra: Story = {
  render: () => (
    <Stack gap={8}>
      <Seccion titulo="Papeles del texto">
        {PAPELES.map((p) => (
          <Grid
            key={p.papel}
            columns={{ base: 1, md: 3 }}
            gap={2}
            align="center"
          >
            <Nombre token={p.papel} nota={`${p.size} · ${p.weight}`} />
            <div style={{ gridColumn: "span 2" }}>
              <Text
                size={p.size}
                weight={p.weight}
                caps={p.caps}
                numeric={p.numeric}
                tone={p.muted ? "muted" : "default"}
              >
                {p.ejemplo}
              </Text>
            </div>
          </Grid>
        ))}
      </Seccion>
      <Seccion titulo="Escala">
        {(
          [
            "2xs",
            "xs",
            "sm",
            "md",
            "lg",
            "xl",
            "2xl",
            "3xl",
            "4xl",
            "5xl",
          ] as const
        ).map((t) => (
          <Inline key={t} gap={4} align="center">
            <div style={{ width: "13rem" }}>
              <Nombre
                token={`--lb-font-size-${t}`}
                nota={`${parseFloat(fontSize[t]) * 16} px`}
              />
            </div>
            <span
              style={{
                fontSize: `var(--lb-font-size-${t})`,
                lineHeight: `var(--lb-line-height-${t})`,
              }}
            >
              Receta 218
            </span>
          </Inline>
        ))}
      </Seccion>
    </Stack>
  ),
};

function Color({ token, nota }: { token: string; nota?: string }) {
  return (
    <Stack gap={1}>
      <div
        style={{
          height: "var(--lb-space-12)",
          background: `var(--lb-color-${token})`,
          border: "1px solid var(--lb-color-border)",
          borderRadius: "var(--lb-radius-md)",
        }}
      />
      <Nombre token={token} nota={nota} />
    </Stack>
  );
}

const PALETAS = [
  ["emerald", "correcto"],
  ["amber", "atención"],
  ["red", "error"],
  ["blue", "información"],
  ["violet", "categoría"],
  ["indigo", "categoría"],
  ["orange", "categoría"],
  ["pink", "categoría"],
] as const;

/** Colores por su papel. Cambia el tema en la barra para verlos en oscuro y en alto contraste. */
export const Colores: Story = {
  render: () => (
    <Stack gap={8}>
      <Seccion titulo="Marca y superficies">
        <Grid minItemWidth="9rem" gap={4}>
          <Color token="brand" nota="lo cambia cada app" />
          <Color token="primary" nota="acción, enlace" />
          <Color token="primary-subtle" nota="fondo de lo elegido" />
          <Color token="background" nota="página, tarjeta" />
          <Color token="muted" nota="fondo apagado" />
          <Color token="border" nota="bordes y líneas" />
          <Color token="muted-foreground" nota="texto secundario" />
          <Color token="foreground" nota="texto" />
        </Grid>
      </Seccion>
      <Seccion titulo="Estados, relleno con su texto">
        <Inline gap={3}>
          {["primary", "success", "warning", "danger", "info"].map((c) => (
            <span
              key={c}
              style={{
                padding: "var(--lb-space-2) var(--lb-space-4)",
                borderRadius: "var(--lb-radius-md)",
                background: `var(--lb-color-${c})`,
                color: `var(--lb-color-${c}-foreground)`,
                fontSize: "var(--lb-font-size-sm)",
                fontWeight:
                  "var(--lb-font-weight-medium)" as CSSProperties["fontWeight"],
              }}
            >
              {c}
            </span>
          ))}
        </Inline>
      </Seccion>
      <Seccion titulo="Paletas suaves">
        <Grid minItemWidth="14rem" gap={3}>
          {PALETAS.map(([c, uso]) => (
            <Inline
              key={c}
              gap={3}
              align="center"
              style={{
                padding: "var(--lb-space-3)",
                background: `var(--lb-color-${c}-subtle)`,
                border: `1px solid var(--lb-color-${c}-border)`,
                borderRadius: "var(--lb-radius-lg)",
                color: `var(--lb-color-${c}-strong)`,
              }}
            >
              <span
                style={{
                  width: "var(--lb-space-3)",
                  height: "var(--lb-space-3)",
                  borderRadius: "var(--lb-radius-full)",
                  background: `var(--lb-color-${c}-accent)`,
                }}
              />
              <Text size="sm" weight="medium">
                {c}: {uso}
              </Text>
            </Inline>
          ))}
        </Grid>
      </Seccion>
      <Seccion titulo="Neutros">
        <Grid minItemWidth="7rem" gap={3}>
          {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => (
            <Color key={n} token={`neutral-${n}`} />
          ))}
        </Grid>
      </Seccion>
    </Stack>
  ),
};

const caja: CSSProperties = {
  width: "var(--lb-space-16)",
  height: "var(--lb-space-16)",
  background: "var(--lb-color-primary-subtle)",
  border: "1px solid var(--lb-color-primary-border)",
};

const SOMBRAS = [
  ["sm", "tarjeta, botón"],
  ["md", "con el puntero encima"],
  ["lg", "lo que flota"],
] as const;

const FOCOS = [
  ["", "campo", "ring"],
  ["-danger", "campo con error", "danger"],
  ["-warning", "campo con aviso", "warning"],
  ["-success", "campo correcto", "success"],
  ["-strong", "botón", "border"],
] as const;

/** Espacios, radios, sombras, foco, movimiento y capas. */
export const EspacioYForma: Story = {
  name: "Espacio y forma",
  render: () => (
    <Stack gap={8}>
      <Seccion titulo="Espacios">
        {Object.entries(space)
          .filter(([k]) => k !== "0")
          .sort((a, b) => parseFloat(a[1]) - parseFloat(b[1]))
          .map(([k, v]) => (
            <Inline key={k} gap={4} align="center">
              <div style={{ width: "13rem" }}>
                <Nombre
                  token={`--lb-space-${k}`}
                  nota={`${parseFloat(v) * 16} px`}
                />
              </div>
              <div
                style={{
                  width: `var(--lb-space-${k})`,
                  height: "var(--lb-space-4)",
                  background: "var(--lb-color-primary)",
                }}
              />
            </Inline>
          ))}
      </Seccion>
      <Seccion titulo="Radios">
        <Inline gap={6}>
          {Object.keys(radius).map((r) => (
            <Stack key={r} gap={2}>
              <div style={{ ...caja, borderRadius: `var(--lb-radius-${r})` }} />
              <Nombre token={r} />
            </Stack>
          ))}
        </Inline>
      </Seccion>
      <Seccion titulo="Sombras">
        <Inline gap={8}>
          {SOMBRAS.map(([s, uso]) => (
            <Stack key={s} gap={4}>
              <div
                style={{
                  ...caja,
                  width: "9rem",
                  background: "var(--lb-color-background)",
                  borderColor: "var(--lb-color-border)",
                  borderRadius: "var(--lb-radius-lg)",
                  boxShadow: `var(--lb-shadow-${s})`,
                }}
              />
              <Nombre token={s} nota={uso} />
            </Stack>
          ))}
        </Inline>
      </Seccion>
      <Seccion titulo="Foco">
        <Inline gap={6}>
          {FOCOS.map(([s, uso, borde]) => (
            <Stack key={s} gap={3}>
              <div
                style={{
                  width: "10rem",
                  height: "var(--lb-control-height-md)",
                  border: `1px solid var(--lb-color-${borde})`,
                  borderRadius: "var(--lb-radius-md)",
                  boxShadow: `var(--lb-focus-ring${s})`,
                }}
              />
              <Nombre token={`focus-ring${s}`} nota={uso} />
            </Stack>
          ))}
        </Inline>
      </Seccion>
      <Seccion titulo="Movimiento y capas">
        <Grid columns={{ base: 1, md: 2 }} gap={6}>
          <Stack gap={2}>
            {Object.entries(duration).map(([k, v]) => (
              <Nombre key={k} token={`--lb-duration-${k}`} nota={v} />
            ))}
          </Stack>
          <Stack gap={2}>
            {Object.entries(zIndex).map(([k, v]) => (
              <Nombre key={k} token={`--lb-z-${k}`} nota={String(v)} />
            ))}
          </Stack>
        </Grid>
      </Seccion>
    </Stack>
  ),
};
