# @rubenpazch/file-upload

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Zona para subir uno o varios archivos (arrastrar y soltar o elegir), con validación de tipo, tamaño y cantidad, y lista para quitarlos.

- **Usar cuando:** Adjuntar documentos o archivos en un formulario.
- **Evitar cuando:** Una sola imagen con vista previa (logo, foto): usa ImageUpload.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/file-upload
```

**Ejemplo** (se importa todo de `@rubenpazch/ui`):

```tsx
const [archivos, setArchivos] = useState<File[]>([]);
return <FileUpload label="Adjuntos" value={archivos} onChange={setArchivos} />;
```

## FileUpload

Zona para subir uno o varios archivos: arrastrar y soltar o "Elegir archivos" (teclado).
Valida tipo, tamaño, cantidad y duplicados; los rechazados se informan en la zona y por `onReject`.
No sube nada: entrega los `File` a la app, que decide cuándo y cómo enviarlos.

| Prop           | Tipo                                    | Req. | Por defecto | Descripción                                                                                                                                                                             |
| -------------- | --------------------------------------- | ---- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onChange`     | `(files: File[]) => void`               | sí   |             | Nueva lista de archivos (agregados o quitados).                                                                                                                                         |
| `value`        | `File[]`                                | sí   |             | Archivos elegidos (controlado).                                                                                                                                                         |
| `accept`       | `string`                                |      |             | Tipos aceptados como en `<input accept>`: ".pdf,.docx", "image/*", "application/pdf".                                                                                                   |
| `className`    | `string`                                |      |             |                                                                                                                                                                                         |
| `disabled`     | `boolean`                               |      | `false`     |                                                                                                                                                                                         |
| `error`        | `string`                                |      |             | Error externo (validación del formulario).                                                                                                                                              |
| `hint`         | `string`                                |      |             |                                                                                                                                                                                         |
| `id`           | `string`                                |      |             |                                                                                                                                                                                         |
| `label`        | `string`                                |      |             |                                                                                                                                                                                         |
| `labels`       | `Partial<FileUploadLabels>`             |      |             | Textos de la interfaz; por defecto, los del idioma activo (`UiLocaleProvider`).                                                                                                         |
| `maxFiles`     | `number`                                |      |             | Máximo de archivos (por defecto sin límite).                                                                                                                                            |
| `maxSizeMB`    | `number`                                |      |             | Tamaño máximo por archivo en MB.                                                                                                                                                        |
| `multiple`     | `boolean`                               |      | `true`      | Permitir varios archivos (por defecto sí).                                                                                                                                              |
| `name`         | `string`                                |      |             |                                                                                                                                                                                         |
| `onReject`     | `(rejections: FileRejection[]) => void` |      |             | Archivos que no se aceptaron y por qué (para avisar o registrar).                                                                                                                       |
| `required`     | `boolean`                               |      | `false`     |                                                                                                                                                                                         |
| `showFileList` | `boolean`                               |      | `true`      | Muestra la lista de archivos elegidos con su botón para quitarlos (por defecto sí). Apágala cuando la pantalla ya muestra cada archivo a su manera (con su propio botón para quitarlo). |

**Otras exportaciones de `@rubenpazch/file-upload`**

- `DEFAULT_FILE_UPLOAD_LABELS`: Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.
- `aceptaArchivo(file: File, accept?: string): boolean`: ¿El archivo cumple `accept`? (extensiones, tipos MIME exactos o con comodín).

**Tipos de `@rubenpazch/file-upload`**

- `FileRejection`: Un archivo que `FileUpload` no aceptó y por qué.
  - `file: File` — El archivo rechazado.
  - `reason: string` — Motivo legible, ya en español.
- `FileUploadLabels`: Textos de `FileUpload`. Claves: `drop`, `choose`, `dropActive`, `remove`, `invalidType`, `tooLarge`, `tooMany`, `duplicate`, `maxSize`, `list`, `listNamed`.

<!-- catalogo:fin -->
