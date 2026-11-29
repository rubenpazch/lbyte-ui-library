# @rubenpazch/image-viewer

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

Visor de imágenes a pantalla completa con zoom (botones, rueda, pellizco, doble toque), arrastre y paso entre imágenes por flechas, teclado o deslizando.

- **Usar cuando:** Ver fotos o documentos escaneados en grande: galerías de un registro, adjuntos, fotos tomadas con la cámara.
- **Evitar cuando:** Una miniatura o vista previa dentro de la página: usa <img> o ImageUpload. PDF: ábrelo en una pestaña o con el visor del navegador.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/image-viewer
```

## ImageViewer

Visor de imágenes a pantalla completa con zoom, para mouse y pantalla táctil:
botones (+, −, 100 %), rueda del mouse, pellizco con dos dedos, doble clic o
doble toque, arrastrar para moverse cuando está ampliada y deslizar para
cambiar de imagen. Teclado: ← → cambian de imagen, + − hacen zoom, 0
restablece y Escape cierra (sin llegar a lo que está debajo, como un Drawer).

| Prop             | Tipo                                              | Req. | Por defecto | Descripción                                                      |
| ---------------- | ------------------------------------------------- | ---- | ----------- | ---------------------------------------------------------------- |
| `images`         | `ImageViewerItem[]`                               | sí   |             | Imágenes que se pueden recorrer.                                 |
| `onClose`        | `() => void`                                      | sí   |             | Cierra el visor (botón, Escape).                                 |
| `index`          | `number`                                          |      |             | Imagen visible (controlado). Úsalo junto con `onIndexChange`.    |
| `initialIndex`   | `number`                                          |      | `0`         | Imagen con la que abre (no controlado).                          |
| `labels`         | `Partial<ImageViewerLabels>`                      |      |             | Textos de la interfaz; por defecto en español.                   |
| `onDownload`     | `(image: ImageViewerItem, index: number) => void` |      |             | Muestra "Descargar" y recibe la imagen visible.                  |
| `onIndexChange`  | `(index: number) => void`                         |      |             | Se llama al cambiar de imagen (flechas, teclado o deslizar).     |
| `onOpenInNewTab` | `(image: ImageViewerItem, index: number) => void` |      |             | Muestra "Abrir en una pestaña nueva" (solo en pantallas anchas). |

## DEFAULT_IMAGE_VIEWER_LABELS

Textos en castellano (los del diccionario `es`). Con `UiLocaleProvider` cambian solos.

_Sin props documentadas._

Tipos: `ImageViewerProps`, `ImageViewerItem`, `ImageViewerLabels`.

<!-- catalogo:fin -->
