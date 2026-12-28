# Mejoras traídas de optica (0.16.0)

La librería nació de los componentes de optica (`rubenpazch/optica`, `frontend/src/components/`). Desde entonces
las dos copias siguieron caminos distintos. Antes de migrar optica a `@rubenpazch/ui`, el 2026-11-29 se
compararon los 24 componentes que existen en los dos lados y se trajeron a la librería las mejoras que solo
tenía optica.

- PRs: [#82](https://github.com/rubenpazch/lbyte-ui-library/pull/82) (mejoras y obsoletos) y
  [#83](https://github.com/rubenpazch/lbyte-ui-library/pull/83) (componentes nuevos), integrados el 2026-11-29.
  **Publicados juntos en `@rubenpazch/ui` 0.16.0** (no hubo 0.15.0 en npm): `image-upload` 3.2.0,
  `info-row` 3.1.0, `select` 1.4.0, `pagination` 3.3.0, `icons` 6.6.0, `image-viewer` 1.1.0 y
  `phone-input` 1.1.0.
- Siguiente paso de la misma migración: idiomas ([#88](https://github.com/rubenpazch/lbyte-ui-library/pull/88),
  ver [textos-e-idiomas.md](textos-e-idiomas.md)); después, la app (fase 2, PRs a `pruebas` en optica).
- Inventario completo y plan de la migración de la app: `lbyte-contexto/ui/migraciones/optica.md`.

## Resultado de la comparación

En casi todos los componentes **la versión de la librería ya era más completa**: `labels`, accesibilidad,
`id`/`name`, `forwardRef`. Autocomplete, CheckboxInput, DateInput, DraggableList, Drawer, IconButton,
IdentificationInput, NumericPicker, NumericUpPicker, Tabs, LoadingSpinner y ConfirmationDialog no necesitaron
cambios. Las mejoras de optica eran pocas y concretas:

| Componente          | Qué se trajo                                                                                                                                                                                                                                                                                                                                                                                                    | Qué no se trajo y por qué                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ImageUpload` 3.2.0 | **Avance de la subida**: `onUpload(file, onProgress)` (segundo argumento opcional) muestra "Subiendo… 42 %" y "Procesando…" al 100 %. **Tomar foto en escritorio** (`allowCameraCapture`, apagado por defecto: optica lo enciende; en celular/tablet no aparece porque el selector de archivos ya ofrece la cámara). `currentFileIsPdf` (URLs `blob:` sin extensión) y `currentFileName` (nombre al descargar). | —                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `icons` 6.6.0       | `CameraIcon` (Lucide `camera`), en lugar del SVG escrito dentro del componente de optica                                                                                                                                                                                                                                                                                                                        | —                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `InfoRow` 3.1.0     | `size="responsive"` (como `xs` en el celular, `md` desde 768 px) y `compactVerticalPadding`. El layout `horizontal` usa siempre el relleno reducido, como en optica                                                                                                                                                                                                                                             | —                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `Select` 1.4.0      | `warning` (no bloquea; se oculta si hay `error`), `onBlur`, `onFocus`                                                                                                                                                                                                                                                                                                                                           | El menú desplegable propio de optica (con portal y volteo): el `<select>` nativo es más accesible y cómodo en el celular; para listas largas con búsqueda está `Autocomplete`. `size`, `icon` y `readOnly`: optica no los usa en ninguna pantalla. Valores numéricos: el `Select` sigue con `string` (cambiarlo rompería el tipo de `onChange` en las 31 pantallas de otras apps); optica convierte con `String()`/`Number()` |
| `Pagination` 3.3.0  | Resumen con `totalCount` ("230 en total", o "Mostrando 51–100 de 230" con `pageSize`), `compactOnMobile` (en < 640 px solo anterior/siguiente y "3 / 10"), `hideWhenSinglePage` (el `alwaysShow` de optica, al revés). Textos en `labels`                                                                                                                                                                       | El `loading` de optica: se usa `disabled`                                                                                                                                                                                                                                                                                                                                                                                     |

### Componentes nuevos (de optica)

| Componente                                  | Qué es                                                                                                                                                                                                   | Cómo se separó de optica                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ImageViewer` (presentación, paquete nuevo) | Visor a pantalla completa: zoom por botones, rueda, pellizco y doble clic/toque; arrastre ampliado; paso entre imágenes por flechas, teclado o deslizando. Escape cierra sin llegar a lo que está debajo | optica carga cada foto con la sesión (`useProtectedFile`). En la librería cada imagen trae su `src` o `status` (`loading`/`error`): la app resuelve la URL y la librería no sabe de sesiones. Se corrigieron dos reglas del lint de React que el código de optica no cumplía (`setState` en un efecto para volver al 100 %, y leer un `ref` en el render) |
| `PhoneInput` (formularios, paquete nuevo)   | País con prefijo (+51 por defecto) y número formateado con la máscara del país; valida los dígitos y muestra el número internacional                                                                     | Cada país pasó de funciones repetidas (`format`, `validate` por país) a datos (`digits`, `mask`). Exporta `PHONE_COUNTRIES`, `formatPhone`, `isValidPhone` y `phoneDigits`, que reemplazan el `COUNTRY_CONFIGS` que optica usa en sus formularios de paciente                                                                                             |

### Obsoletos (desde 0.16.0, retirados en 0.44.0)

> Retirados el 2026-12-27: ninguna app los importaba. Las versiones publicadas siguen en npm.

`PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch` quedan `@deprecated` (aviso en el
catálogo, "OBSOLETO" en el resumen). Solo los usa optica, reciben entidades del negocio y la versión de optica
avanzó mucho desde febrero (OT, IA, reposiciones, menús "Imprimir" y "Más acciones"): por el criterio 0010 van
locales en la app, construidos con `Card`, `DescriptionList`, `Badge`, `Menu` y `Tooltip`. Siguen funcionando;
se quitan en la próxima versión mayor.

## Pendientes que dejó este trabajo

- ~~**Idiomas**: los textos nuevos están en `labels`, pero el castellano por defecto vive dentro de cada
  componente, y el resumen de `Pagination` formatea con `"es-PE"` fijo.~~ Resuelto con el proveedor de
  idioma: [textos-e-idiomas.md](textos-e-idiomas.md) ([#88](https://github.com/rubenpazch/lbyte-ui-library/pull/88)).
- `onBlur`/`onFocus` de `PhoneInput` solo están en el campo del número (el selector de país los recibe desde
  `Select` 1.4.0; se pueden conectar cuando `phone-input` dependa de esa versión).

## Cómo se hizo la comparación (para repetirla con otra app)

1. Listar los componentes locales de la app con el mismo nombre que un paquete de la librería.
2. Comparar los nombres de las props de cada par (las que solo tiene la app son candidatas).
3. Contar cuántas pantallas usan cada prop candidata: si la app no la usa, no se trae.
4. Para cada prop que sí se trae, comprobar que sea compatible con las otras apps que ya usan el componente.
