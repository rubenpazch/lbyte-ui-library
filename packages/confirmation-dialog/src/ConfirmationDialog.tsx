import React from "react";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";
import Button from "@rubenpazch/button";
import Modal from "@rubenpazch/modal";

export interface ConfirmationDialogProps {
  /** Si está abierto (el mismo nombre que en `Modal`). */
  open?: boolean;
  /** Nombre anterior de `open`; sigue funcionando. @deprecated Usa `open`. */
  isOpen?: boolean;
  /** Pregunta o título: "¿Eliminar la convocatoria?". */
  title: string;
  /** Explicación de la consecuencia. */
  message: React.ReactNode;
  /** Texto del botón de confirmar (por defecto "Confirmar"). */
  confirmText?: string;
  /** Texto del botón de cancelar (por defecto "Cancelar"). */
  cancelText?: string;
  /** Acción destructiva: botón rojo. */
  isDangerous?: boolean;
  /** Muestra el botón de confirmar cargando y bloquea los botones. */
  isLoading?: boolean;
  /** Al confirmar. */
  onConfirm: () => void;
  /** Al cancelar, pulsar Escape o hacer clic fuera (si no está cargando). */
  onCancel: () => void;
  /** Contenido extra bajo el mensaje (p. ej. un campo "motivo"). */
  children?: React.ReactNode;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["confirmationDialog"]>;
}

/**
 * Diálogo de confirmación (alertdialog) sobre Modal: foco retenido, Escape para cancelar y
 * el foco inicial en "Cancelar", la opción segura.
 */
export default function ConfirmationDialog({
  open,
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  isDangerous = false,
  isLoading = false,
  onConfirm,
  onCancel,
  children,
  labels,
}: ConfirmationDialogProps) {
  const t = useUiMessages("confirmationDialog", labels, {
    confirm: confirmText,
    cancel: cancelText,
  });
  const cancel = () => {
    if (!isLoading) onCancel();
  };
  return (
    <Modal
      open={open ?? isOpen ?? false}
      onClose={cancel}
      role="alertdialog"
      size="sm"
      title={title}
      description={message}
      showCloseButton={false}
      closeOnOverlayClick={!isLoading}
      closeOnEscape={!isLoading}
      footer={
        <>
          <Button
            onClick={cancel}
            disabled={isLoading}
            variant="outlined"
            color="secondary"
          >
            {t.cancel}
          </Button>
          <Button
            onClick={onConfirm}
            loading={isLoading}
            variant="contained"
            color={isDangerous ? "error" : "primary"}
          >
            {t.confirm}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
}
