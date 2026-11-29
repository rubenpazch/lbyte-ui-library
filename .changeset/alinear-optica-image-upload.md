---
"@rubenpazch/image-upload": minor
"@rubenpazch/icons": minor
"@rubenpazch/ui": minor
---

ImageUpload (mejoras traídas de optica):

- **Avance de la subida**: `onUpload(file, onProgress)` recibe un segundo argumento opcional; si
  quien llama informa la fracción enviada (0..1), se ve una barra con el porcentaje y "Procesando…"
  al llegar al 100 %. Quien ignora `onProgress` sigue viendo el indicador de carga de siempre.
- **Tomar foto en escritorio** (`allowCameraCapture`, apagado por defecto): abre la cámara del equipo
  con `getUserMedia`, captura y sube la foto. En celulares y tablets no aparece, porque el selector
  de archivos ya ofrece la cámara nativa. Se cierra con Escape y apaga la cámara al cerrar.
- `currentFileIsPdf` para URLs `blob:` sin extensión y `currentFileName` como nombre de descarga.
- Textos nuevos en `labels`: `uploadingPercent`, `processing`, `progressLabel`, `takePhoto`,
  `capturePhoto`, `cancelCamera`, `cameraInstructions`, `cameraError`, `cameraCaptureFailed`.

Icons: nuevo `CameraIcon` (Lucide `camera`).
