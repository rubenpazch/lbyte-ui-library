import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import Button from "@rubenpazch/button";
import ImageViewer, { type ImageViewerProps } from "./ImageViewer";

const foto = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

const imagenes = [
  { id: 1, src: foto("receta", 1200, 1600), caption: "OT 1024 · 12/11/2026" },
  { id: 2, src: foto("lentes", 1600, 1067), caption: "OT 1025 · 13/11/2026" },
  { id: 3, src: foto("montura", 1200, 1200), caption: "OT 1026 · 14/11/2026" },
];

/** Abre el visor con un botón, como se usa en una galería. */
const ConBoton = (props: Omit<ImageViewerProps, "onClose">) => {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <Button onClick={() => setAbierto(true)}>Ver fotos</Button>
      {abierto && <ImageViewer {...props} onClose={() => setAbierto(false)} />}
    </>
  );
};

const meta: Meta<ImageViewerProps> = {
  title: "Presentación/ImageViewer",
  component: ImageViewer,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  render: (args) => <ConBoton {...args} />,
};

export default meta;
type Story = StoryObj<ImageViewerProps>;

export const Galeria: Story = {
  name: "Galería",
  args: {
    images: imagenes,
    onDownload: (imagen) => window.open(imagen.src, "_blank"),
    onOpenInNewTab: (imagen) => window.open(imagen.src, "_blank"),
  },
};

export const UnaImagen: Story = {
  name: "Una sola imagen",
  args: { images: [imagenes[0]] },
};

export const Cargando: Story = {
  name: "Cargando (URL protegida aún sin resolver)",
  args: { images: [{ id: 1, caption: "Foto de la receta" }] },
};

export const ConError: Story = {
  name: "No se pudo cargar",
  args: {
    images: [{ id: 1, caption: "Foto de la receta", status: "error" }],
  },
};
