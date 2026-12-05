import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import Card from "./Card";
import { CardHeader, CardBody, CardFooter } from "./Card";
const meta: Meta<typeof Card> = {
  title: "Presentación/Card",
  component: Card,
  tags: ["autodocs"],
};
export default meta;

export const Ejemplo: StoryObj<typeof Card> = {
  render: () => (
    <>
      <Card style={{ maxWidth: 360 }}>
        <CardHeader title="Noviembre 2026" subtitle="Obligaciones del mes" />
        <CardBody>Total por pagar: S/ 1 250.00</CardBody>
        <CardFooter>
          <button>Ver detalle</button>
        </CardFooter>
      </Card>
    </>
  ),
};

export const ContenidoQueSale: StoryObj<typeof Card> = {
  name: "Contenido que sale (overflow visible)",
  render: () => (
    <Card overflow="visible" style={{ maxWidth: 360 }}>
      <CardHeader
        title="Salida"
        subtitle="Un calendario o un tooltip pueden salir de la tarjeta"
      />
      <CardBody>
        <div style={{ position: "relative" }}>
          <button>Fecha</button>
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              width: 240,
              height: 120,
              marginTop: 4,
              border: "1px solid #ccc",
              background: "white",
              borderRadius: 8,
              padding: 8,
            }}
          >
            Calendario desplegado
          </div>
        </div>
      </CardBody>
    </Card>
  ),
};
