# ImageUpload

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Subida de imagen o PDF con vista previa, arrastrar y soltar, validación de tipo y tamaño.

- **Usar cuando:** Fotos de perfil, comprobantes, documentos adjuntos (suele enviar a archivos-api).
- **Evitar cuando:** Muchos archivos a la vez sin vista previa.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/image-upload
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
<ImageUpload label="Foto de la receta" onUpload={subir} />
```

## ImageUpload

El `ref` apunta al `<input type="file">`.

| Prop                 | Tipo                                                                                    | Req. | Por defecto                                    | Descripción                                                                                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------- | ---- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onUpload`           | `(file: File, onProgress?: ((fraction: number) => void) \| undefined) => Promise<void>` | sí   |                                                | Sube el archivo. Si quien llama puede seguir la petición (XHR, axios `onUploadProgress`…), informa la fracción enviada (0..1) con `onProgress` y se muestra una barra de avance; si no, solo un indicador de carga. |
| `acceptedFormats`    | `string[]`                                                                              |      | `["image/jpeg", "image/png", "image/svg+xml"]` | Tipos MIME aceptados (por defecto JPEG, PNG y SVG). Agrega "application/pdf" para aceptar PDF. Otro tipo se rechaza con un mensaje.                                                                                 |
| `allowCameraCapture` | `boolean`                                                                               |      | `false`                                        | Muestra "Tomar foto" para capturar con la cámara del equipo (getUserMedia). Solo en escritorio: en celulares y tablets el selector de archivos ya ofrece la cámara nativa. Requiere aceptar algún `image/*`.        |
| `className`          | `string`                                                                                |      | ``                                             |                                                                                                                                                                                                                     |
| `currentFileIsPdf`   | `boolean`                                                                               |      | `false`                                        | El archivo actual es un PDF aunque su URL no termine en `.pdf` (p. ej. una URL `blob:` sin extensión).                                                                                                              |
| `currentFileName`    | `string`                                                                                |      |                                                | Nombre sugerido al descargar el archivo actual.                                                                                                                                                                     |
| `currentImageUrl`    | `string`                                                                                |      |                                                | URL del archivo ya guardado: se muestra como vista previa (o enlace si es PDF).                                                                                                                                     |
| `disabled`           | `boolean`                                                                               |      | `false`                                        |                                                                                                                                                                                                                     |
| `error`              | `string`                                                                                |      |                                                | Error externo (validación del formulario).                                                                                                                                                                          |
| `hint`               | `string`                                                                                |      |                                                | Texto de ayuda bajo el campo.                                                                                                                                                                                       |
| `id`                 | `string`                                                                                |      |                                                |                                                                                                                                                                                                                     |
| `label`              | `string`                                                                                |      |                                                |                                                                                                                                                                                                                     |
| `labels`             | `Partial<ImageUploadLabels>`                                                            |      |                                                | Textos de la interfaz; por defecto en español.                                                                                                                                                                      |
| `maxSizeMB`          | `number`                                                                                |      | `5`                                            | Tamaño máximo en MB (por defecto 5); un archivo mayor se rechaza con un mensaje.                                                                                                                                    |
| `name`               | `string`                                                                                |      |                                                |                                                                                                                                                                                                                     |
| `onRemove`           | `() => Promise<void>`                                                                   |      |                                                | Borra el archivo actual. Si no se pasa, no se muestra el botón de quitar.                                                                                                                                           |
| `previewHeight`      | `number`                                                                                |      | `200`                                          | Alto máximo de la vista previa en px (por defecto 200).                                                                                                                                                             |
| `previewWidth`       | `number`                                                                                |      | `200`                                          | Ancho máximo de la vista previa en px (por defecto 200).                                                                                                                                                            |
| `required`           | `boolean`                                                                               |      | `false`                                        |                                                                                                                                                                                                                     |

**Otras exportaciones de `@rubenpazch/image-upload`**

- `DEFAULT_IMAGE_UPLOAD_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.

**Tipos de `@rubenpazch/image-upload`**

- `ImageUploadLabels`: Textos de `ImageUpload`. Claves: `uploadImage`, `uploading`, `uploadingPercent`, `processing`, `progressLabel`, `invalidFileType`, `fileSizeExceeded`, `uploadFailed`, `removeFailed`, `viewDocument`, `downloadDocument`, `downloadImage`, `changeImage`, `remove`, `clickToUpload`, `dragAndDrop`, `upTo`, `maxSize`, `uploadError`, `pdfDocument`, `previewAltText`, `takePhoto`, `capturePhoto`, `cancelCamera`, `cameraInstructions`, `cameraError`, `cameraCaptureFailed`.

<!-- catalogo:fin -->
