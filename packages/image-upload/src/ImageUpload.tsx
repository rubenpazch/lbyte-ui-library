import React, { useEffect, useRef, useState } from "react";
import {
  CameraIcon,
  DocumentIcon,
  SpinnerIcon,
  UploadIcon,
} from "@rubenpazch/icons";
import Button from "@rubenpazch/button";
import styles from "./ImageUpload.module.css";

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

const interpolate = (
  template: string,
  values: Record<string, string | number>,
) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));

export type ImageUploadLabels = {
  uploadImage: string;
  uploading: string;
  /** Con `{percent}`: se muestra mientras sube si `onUpload` informa el avance. */
  uploadingPercent: string;
  /** Archivo enviado al 100 %, esperando la respuesta del servidor. */
  processing: string;
  /** Nombre accesible de la barra de avance. */
  progressLabel: string;
  invalidFileType: string;
  fileSizeExceeded: string;
  uploadFailed: string;
  removeFailed: string;
  viewDocument: string;
  downloadDocument: string;
  downloadImage: string;
  changeImage: string;
  remove: string;
  clickToUpload: string;
  dragAndDrop: string;
  upTo: string;
  uploadError: string;
  pdfDocument: string;
  previewAltText: string;
  takePhoto: string;
  capturePhoto: string;
  cancelCamera: string;
  cameraInstructions: string;
  cameraError: string;
  cameraCaptureFailed: string;
};

export const DEFAULT_IMAGE_UPLOAD_LABELS: ImageUploadLabels = {
  uploadImage: "Subir imagen",
  uploading: "Subiendo…",
  uploadingPercent: "Subiendo… {percent} %",
  processing: "Procesando…",
  progressLabel: "Avance de la subida",
  invalidFileType: "Formato no permitido. Usa: {formats}",
  fileSizeExceeded: "El archivo pesa {size} MB; el máximo es {maxSize} MB",
  uploadFailed: "No se pudo subir el archivo",
  removeFailed: "No se pudo quitar el archivo",
  viewDocument: "Ver documento",
  downloadDocument: "Descargar documento",
  downloadImage: "Descargar imagen",
  changeImage: "Cambiar",
  remove: "Quitar",
  clickToUpload: "Haz clic para subir",
  dragAndDrop: "o arrastra y suelta",
  upTo: "Hasta",
  uploadError: "Error al subir",
  pdfDocument: "Documento PDF",
  previewAltText: "Vista previa",
  takePhoto: "Tomar foto",
  capturePhoto: "Capturar",
  cancelCamera: "Cancelar",
  cameraInstructions: "Encuadra el documento y captura la foto",
  cameraError:
    "No se pudo acceder a la cámara. Revisa los permisos del navegador.",
  cameraCaptureFailed: "No se pudo capturar la foto. Intenta de nuevo.",
};

export interface ImageUploadProps {
  label?: string;
  currentImageUrl?: string;
  /**
   * El archivo actual es un PDF aunque su URL no termine en `.pdf`
   * (p. ej. una URL `blob:` sin extensión).
   */
  currentFileIsPdf?: boolean;
  /** Nombre sugerido al descargar el archivo actual. */
  currentFileName?: string;
  /**
   * Sube el archivo. Si quien llama puede seguir la petición (XHR, axios
   * `onUploadProgress`…), informa la fracción enviada (0..1) con `onProgress`
   * y se muestra una barra de avance; si no, solo un indicador de carga.
   */
  onUpload: (
    file: File,
    onProgress?: (fraction: number) => void,
  ) => Promise<void>;
  onRemove?: () => Promise<void>;
  maxSizeMB?: number;
  acceptedFormats?: string[];
  previewWidth?: number;
  previewHeight?: number;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  /** Texto de ayuda bajo el campo. */
  hint?: string;
  /** Error externo (validación del formulario). */
  error?: string;
  id?: string;
  name?: string;
  /** Textos de la interfaz; por defecto en español. */
  labels?: Partial<ImageUploadLabels>;
  /**
   * Muestra "Tomar foto" para capturar con la cámara del equipo
   * (getUserMedia). Solo en escritorio: en celulares y tablets el selector de
   * archivos ya ofrece la cámara nativa. Requiere aceptar algún `image/*`.
   */
  allowCameraCapture?: boolean;
}

/** Celulares y tablets ya abren la cámara nativa desde el selector de archivos. */
const esEscritorio = () => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const tablet = /iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua);
  const movil = /Mobi|iPhone|iPod|Android.*Mobile|Windows Phone/i.test(ua);
  return !movil && !tablet;
};

/** El `ref` apunta al `<input type="file">`. */
const ImageUpload = React.forwardRef<HTMLInputElement, ImageUploadProps>(
  function ImageUpload(
    {
      label,
      currentImageUrl,
      currentFileIsPdf = false,
      currentFileName,
      onUpload,
      onRemove,
      maxSizeMB = 5,
      acceptedFormats = ["image/jpeg", "image/png", "image/svg+xml"],
      previewWidth = 200,
      previewHeight = 200,
      className = "",
      disabled = false,
      required = false,
      hint,
      error: errorProp,
      id,
      name,
      labels: labelsProp,
      allowCameraCapture = false,
    },
    ref,
  ) {
    const labels = { ...DEFAULT_IMAGE_UPLOAD_LABELS, ...labelsProp };
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-ayuda`;
    const errorId = `${inputId}-error`;
    const displayLabel = label || labels.uploadImage;
    const [preview, setPreview] = useState<string | null>(
      currentImageUrl || null,
    );
    const [uploading, setUploading] = useState(false);
    // Fracción ya enviada; null mientras no se conoce
    const [progress, setProgress] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [cameraOpen, setCameraOpen] = useState(false);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const captureButtonRef = useRef<HTMLButtonElement>(null);
    const cameraSupported =
      allowCameraCapture &&
      typeof navigator !== "undefined" &&
      !!navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function" &&
      acceptedFormats.some((format) => format.startsWith("image/")) &&
      esEscritorio();
    const captureMimeType =
      acceptedFormats.includes("image/png") &&
      !acceptedFormats.includes("image/jpeg")
        ? "image/png"
        : "image/jpeg";
    React.useImperativeHandle(
      ref,
      () => fileInputRef.current as HTMLInputElement,
    );
    const shownError = error ?? errorProp ?? null;
    const describedBy =
      [hint && hintId, shownError && errorId].filter(Boolean).join(" ") ||
      undefined;

    // Sync preview with currentImageUrl prop
    useEffect(() => {
      setPreview(currentImageUrl || null);
    }, [currentImageUrl]);

    const formatFileSize = (bytes: number): string =>
      (bytes / (1024 * 1024)).toFixed(2);

    const validateFile = (file: File): string | null => {
      // Check file type
      if (!acceptedFormats.includes(file.type)) {
        const formats = acceptedFormats.join(", ");
        return interpolate(labels.invalidFileType, { formats });
      }

      // Check file size
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > maxSizeMB) {
        return interpolate(labels.fileSizeExceeded, {
          size: formatFileSize(file.size),
          maxSize: maxSizeMB,
        });
      }

      return null;
    };

    const handleFileChange = async (file: File) => {
      setError(null);

      // Validate file
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }

      // Create preview (only for images, not PDFs)
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        // For PDFs, just set a placeholder to indicate file is selected
        setPreview("PDF_PLACEHOLDER");
      }

      // Upload file
      try {
        setUploading(true);
        setProgress(null);
        await onUpload(file, (fraction) =>
          setProgress(Math.max(0, Math.min(1, fraction))),
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : labels.uploadFailed);
        setPreview(currentImageUrl || null);
      } finally {
        setUploading(false);
        setProgress(null);
      }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileChange(file);
      }
    };

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true);
      } else if (e.type === "dragleave") {
        setDragActive(false);
      }
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      const file = e.dataTransfer.files?.[0];
      if (file) {
        handleFileChange(file);
      }
    };

    const handleRemove = async () => {
      if (onRemove) {
        try {
          setUploading(true);
          await onRemove();
          setPreview(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : labels.removeFailed);
        } finally {
          setUploading(false);
        }
      }
    };

    const handleClick = () => {
      if (!disabled) {
        fileInputRef.current?.click();
      }
    };

    // Abre o cierra la cámara junto con la vista de captura
    useEffect(() => {
      if (!cameraOpen) return;
      let active = true;
      captureButtonRef.current?.focus();
      (async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: { ideal: "environment" } },
            audio: false,
          });
          if (!active) {
            stream.getTracks().forEach((track) => track.stop());
            return;
          }
          streamRef.current = stream;
          // Conectar o reproducir puede fallar (políticas de autoplay); no es crítico
          try {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              await videoRef.current.play();
            }
          } catch {
            /* sin vista previa del video */
          }
        } catch {
          if (active) {
            setCameraError(labels.cameraError);
            setCameraOpen(false);
          }
        }
      })();
      return () => {
        active = false;
        streamRef.current?.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cameraOpen]);

    const openCamera = () => {
      setError(null);
      setCameraError(null);
      setCameraOpen(true);
    };

    const capturePhoto = async () => {
      const video = videoRef.current;
      if (!video || !video.videoWidth) {
        setCameraError(labels.cameraCaptureFailed);
        return;
      }
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setCameraError(labels.cameraCaptureFailed);
        return;
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((result) => resolve(result), captureMimeType, 0.92),
      );
      if (!blob) {
        setCameraError(labels.cameraCaptureFailed);
        return;
      }
      const extension = captureMimeType === "image/png" ? "png" : "jpg";
      const file = new File([blob], `camara-${Date.now()}.${extension}`, {
        type: captureMimeType,
      });
      setCameraOpen(false); // la limpieza del efecto apaga la cámara
      await handleFileChange(file);
    };

    const cameraButton = cameraSupported && (
      <Button
        type="button"
        variant="outlined"
        color="secondary"
        size="small"
        startIcon={<CameraIcon size="sm" />}
        onClick={(event: React.MouseEvent<HTMLElement>) => {
          event.stopPropagation();
          openCamera();
        }}
        disabled={disabled || uploading}
      >
        {labels.takePhoto}
      </Button>
    );
    const isPdf =
      !!preview &&
      (preview.endsWith(".pdf") ||
        preview === "PDF_PLACEHOLDER" ||
        currentImageUrl?.endsWith(".pdf") ||
        (currentFileIsPdf && preview === currentImageUrl));
    const percent = progress === null ? null : Math.round(progress * 100);

    return (
      <div
        className={classNames(styles.container, className)}
        data-testid="image-upload"
      >
        <label htmlFor={inputId} className={styles.label}>
          {displayLabel}
          {required && <span aria-hidden="true"> *</span>}
        </label>

        <div className={styles.content}>
          {/* Upload Area */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={handleClick}
            className={classNames(
              styles.dropzone,
              dragActive && styles.dropzoneActive,
              disabled && styles.dropzoneDisabled,
              Boolean(preview) && styles.dropzoneFilled,
            )}
            data-testid="image-upload-dropzone"
          >
            <input
              ref={fileInputRef}
              id={inputId}
              name={name}
              required={required}
              aria-invalid={shownError ? true : undefined}
              aria-describedby={describedBy}
              type="file"
              onChange={handleInputChange}
              accept={acceptedFormats.join(",")}
              className={styles.inputHidden}
              disabled={disabled || uploading}
              data-testid="image-upload-input"
            />

            {uploading ? (
              <div
                className={styles.uploading}
                data-testid="image-upload-progress"
              >
                <SpinnerIcon size="lg" className={styles.uploadingIcon} />
                <p className={styles.uploadingText} aria-live="polite">
                  {percent === null
                    ? labels.uploading
                    : percent >= 100
                      ? labels.processing
                      : interpolate(labels.uploadingPercent, { percent })}
                </p>
                {percent !== null && (
                  <div
                    role="progressbar"
                    aria-label={labels.progressLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                    className={styles.progressTrack}
                  >
                    <div
                      className={classNames(
                        styles.progressBar,
                        percent >= 100 && styles.progressBarDone,
                      )}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                )}
              </div>
            ) : preview ? (
              <div className={styles.preview}>
                {isPdf ? (
                  // PDF preview
                  <div className={styles.pdfPreview}>
                    <DocumentIcon className={styles.pdfIcon} />
                    <p className={styles.pdfLabel}>{labels.pdfDocument}</p>
                    {currentImageUrl && (
                      <div className={styles.linkGroup}>
                        <a
                          href={currentImageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkPrimary}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {labels.viewDocument}
                        </a>
                        <a
                          href={currentImageUrl}
                          download={currentFileName ?? ""}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkSecondary}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {labels.downloadDocument}
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  // Image preview
                  <div className={styles.imagePreview}>
                    <img
                      src={preview}
                      alt={labels.previewAltText}
                      style={{
                        maxWidth: previewWidth,
                        maxHeight: previewHeight,
                      }}
                      className={styles.previewImage}
                    />
                    {currentImageUrl && (
                      <div className={styles.linkGroup}>
                        <a
                          href={currentImageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkPrimary}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {labels.viewDocument}
                        </a>
                        <a
                          href={currentImageUrl}
                          download={currentFileName ?? ""}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkSecondary}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {labels.downloadImage}
                        </a>
                      </div>
                    )}
                  </div>
                )}
                <div className={styles.actions}>
                  <Button
                    type="button"
                    variant="outlined"
                    color="secondary"
                    size="small"
                    onClick={(event: React.MouseEvent<HTMLElement>) => {
                      event.stopPropagation();
                      handleClick();
                    }}
                    disabled={disabled}
                  >
                    {labels.changeImage}
                  </Button>
                  {cameraButton}
                  {onRemove && (
                    <Button
                      type="button"
                      variant="outlined"
                      color="warning"
                      size="small"
                      onClick={(event: React.MouseEvent<HTMLElement>) => {
                        event.stopPropagation();
                        handleRemove();
                      }}
                      disabled={disabled}
                    >
                      {labels.remove}
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className={styles.prompt}>
                <UploadIcon className={styles.uploadIcon} />
                <p className={styles.promptText}>
                  <span className={styles.promptAction}>
                    {labels.clickToUpload}
                  </span>{" "}
                  {labels.dragAndDrop}
                </p>
                <p className={styles.helperText}>
                  {acceptedFormats
                    .map((format) => format.split("/")[1].toUpperCase())
                    .join(", ")}{" "}
                  {labels.upTo} {maxSizeMB}MB
                </p>
                {cameraButton && (
                  <div className={styles.cameraPrompt}>{cameraButton}</div>
                )}
              </div>
            )}
          </div>

          {/* Error Message */}
          {hint && !shownError && (
            <p id={hintId} className={styles.hint}>
              {hint}
            </p>
          )}
          {shownError && (
            <div id={errorId} className={styles.error} role="alert">
              <h3 className={styles.errorTitle}>{labels.uploadError}</h3>
              <p className={styles.errorMessage}>{shownError}</p>
            </div>
          )}
          {cameraError && !cameraOpen && (
            <div className={styles.error} role="alert">
              <p className={styles.errorMessage}>{cameraError}</p>
            </div>
          )}
        </div>

        {cameraOpen && (
          <div
            className={styles.camera}
            role="dialog"
            aria-modal="true"
            aria-label={labels.takePhoto}
            onKeyDown={(event) => {
              if (event.key === "Escape") setCameraOpen(false);
            }}
          >
            <div className={styles.cameraBody}>
              <video
                ref={videoRef}
                playsInline
                muted
                className={styles.cameraVideo}
              />
              <p className={styles.cameraText}>{labels.cameraInstructions}</p>
              {cameraError && (
                <p className={styles.cameraErrorText}>{cameraError}</p>
              )}
              <div className={styles.cameraActions}>
                <Button
                  ref={captureButtonRef}
                  type="button"
                  startIcon={<CameraIcon size="sm" />}
                  onClick={capturePhoto}
                  disabled={uploading}
                >
                  {labels.capturePhoto}
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  color="secondary"
                  onClick={() => setCameraOpen(false)}
                >
                  {labels.cancelCamera}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  },
);

export default ImageUpload;
