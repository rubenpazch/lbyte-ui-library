import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Modal from "@rubenpazch/modal";
import DatePicker from "./DatePicker";

const Ventana = () => {
  const [open, setOpen] = useState(true);
  const [fecha, setFecha] = useState("2026-11-10");
  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Editar la salida">
      <button>Antes</button>
      <DatePicker label="Fecha" value={fecha} onChange={setFecha} />
    </Modal>
  );
};
const ventana = () =>
  screen.queryByRole("dialog", { name: "Editar la salida" });
const calendario = () => screen.queryByRole("button", { name: "Hoy" });

it("dentro de un Modal, Escape cierra primero el calendario y después la ventana", () => {
  render(<Ventana />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir calendario" }));
  expect(calendario()).toBeInTheDocument();
  // Sigue dentro de la ventana: un lector de pantalla solo ve lo que hay en un aria-modal
  expect(ventana()).toContainElement(calendario());

  fireEvent.keyDown(document.activeElement ?? document, { key: "Escape" });
  expect(calendario()).not.toBeInTheDocument();
  expect(ventana()).toBeInTheDocument();

  fireEvent.keyDown(document.activeElement ?? document, { key: "Escape" });
  expect(ventana()).not.toBeInTheDocument();
});
