# Lbyte UI — instrucciones para agentes (y personas)

Este archivo viaja dentro del paquete npm: si lo estás leyendo en
`node_modules/@rubenpazch/ui/AGENTS.md`, describe **exactamente la versión instalada** en esta app.

## Regla principal

**Toda interfaz de una app Lbyte se construye con `@rubenpazch/ui`.** Antes de escribir un
botón, un campo, un modal, una paginación, un loader o un icono, búscalo en el catálogo:

- `node_modules/@rubenpazch/ui/docs/llms.txt`: índice corto, un componente por línea. Empieza aquí.
- `node_modules/@rubenpazch/ui/docs/componentes/<Nombre>.md`: la ficha de cada uno, con cuándo usarlo,
  cuándo no, un ejemplo, sus props y los tipos de los objetos que recibe (`DataTableColumn`,
  `SidebarItem`, `TreeNode`…).
- `node_modules/@rubenpazch/ui/docs/ICONOS.md`: todos los iconos con su uso y palabras clave en
  español.
- `docs/COMPONENTES.md` (todas las fichas juntas, muy largo: no lo leas entero) y `docs/catalogo.json`
  (lo mismo en JSON, exportado como `@rubenpazch/ui/catalogo.json`) son para buscar y para herramientas.

Lo mismo está publicado en <https://ui.lbyte.pe>, con cada componente en vivo; el índice es
<https://ui.lbyte.pe/llms.txt>. El sitio muestra **la última versión**: si la app tiene otra instalada,
manda lo que hay en `node_modules`.

### Que la app lo sepa

Un agente no mira `node_modules` por su cuenta. Copia esto en el `CLAUDE.md` o `AGENTS.md` de la app:

```md
## Interfaz: @rubenpazch/ui

Toda la interfaz se hace con `@rubenpazch/ui`. Antes de crear o modificar una pantalla:

1. Lee `node_modules/@rubenpazch/ui/AGENTS.md` (reglas) y busca en
   `node_modules/@rubenpazch/ui/docs/llms.txt` el componente que necesitas.
2. Lee su ficha: `node_modules/@rubenpazch/ui/docs/componentes/<Nombre>.md`.
3. Colores, letra y espacios: `node_modules/@rubenpazch/ui/docs/SISTEMA-DE-DISENO.md`.

Para verlos en vivo: https://ui.lbyte.pe (siempre la última versión; manda la instalada).
```

Si un componente existe, úsalo; no lo reescribas ni lo copies.

## Instalación y configuración (una vez por app)

```bash
npm install @rubenpazch/ui
```

En el layout raíz (o con `@import` en el CSS global, en el mismo orden):

```tsx
import "@rubenpazch/ui/tokens.css";
import "@rubenpazch/ui/reset.css"; // quita márgenes, bordes y estilos del navegador
import "@rubenpazch/ui/base.css"; // opcional: tipografía y colores base en body, h1…h6, a
```

`reset.css` vive en la capa `lb-reset`: cualquier estilo sin capa (componentes, la app) le gana.

No hace falta configurar nada más: cada componente trae su propio CSS.

## Cómo importar

```tsx
import {
  Button,
  TextInput,
  ConfirmationDialog,
  CheckIcon,
} from "@rubenpazch/ui";
import type { ButtonProps, SelectOption } from "@rubenpazch/ui";
```

Siempre desde `@rubenpazch/ui`, nunca desde los paquetes sueltos (`@rubenpazch/button`…) ni desde
rutas internas (`dist/…`).

## Next.js (App Router)

- El paquete está marcado `"use client"`: puedes importarlo desde cualquier archivo, incluso
  páginas que son Server Components.
- Un **Server Component no puede pasar funciones** (`onChange`, `onClick`, `onClose`…) a un
  componente. Los formularios y todo lo que tenga eventos o estado van en un componente propio con
  `"use client"` al inicio, que la página importa. Componentes sin eventos (`Button` sin `onClick`,
  `InfoRow`, `Stepper`, iconos) se pueden usar directo en la página.
- Funciona con `output: "export"` (sitios estáticos).

## Estilos

- Usa los **tokens**, nunca colores en hexadecimal ni tamaños sueltos:
  - En el CSS de la app (CSS Modules) o en `style`: `var(--lb-color-primary)`, `var(--lb-space-4)`, `var(--lb-radius-md)`…
  - **Qué token usar en cada caso** (tamaño y peso de cada texto, color por papel, espacios, sombras):
    `node_modules/@rubenpazch/ui/docs/SISTEMA-DE-DISENO.md`. Los valores están en
    `@rubenpazch/ui/tokens.css`.
- **Tema oscuro y alto contraste**: ver la sección siguiente.
- **Color de la marca** (p. ej. una app que se personaliza por organización): redefine
  `--lb-color-brand` en `:root`. El resto se deriva solo (hover, `-subtle`, `-border`, `-accent`,
  `-strong`), y en oscuro y en alto contraste se aclara u oscurece para que se siga leyendo. Las
  apps que redefinen `--lb-color-primary` siguen igual en claro, pero en oscuro su color no se
  ajusta: cámbialo por `--lb-color-brand`.
  ```ts
  document.documentElement.style.setProperty("--lb-color-brand", "#0f766e");
  ```
- Para ajustar un componente usa sus props (`variant`, `color`, `size`, `fullWidth`…) y, si hace
  falta, `className` para márgenes o posición. No sobrescribas sus clases internas.
- Para **ubicar y alinear** bloques usa los componentes de maquetación (ver **Maquetación**) en
  vez de escribir `display: flex` o `grid`; para color, tipografía, radios, sombras y espacios, los
  tokens `var(--lb-*)`.

## Tema oscuro y alto contraste

```tsx
import { applyStoredTheme, UiThemeProvider } from "@rubenpazch/ui";

applyStoredTheme(); // antes de dibujar: sin destello claro al abrir en oscuro
createRoot(raiz).render(
  <UiThemeProvider>
    <App />
  </UiThemeProvider>,
);
```

- Por defecto sigue al sistema de la persona. Si la app aún no está lista para oscuro:
  `defaultTheme="light"` en los dos. Sin proveedor ni atributos, todo queda en claro como siempre.
- El selector ya viene hecho: `SidebarUser` con `panel` muestra el tema y el alto contraste dentro de
  «Mi cuenta». No lo pongas suelto al pie del menú: choca con «Cerrar sesión» y con el botón de contraer.
- Para otro lugar (una pantalla de perfil), `useUiTheme()` da `theme`, `setTheme`, `contrast`, `setContrast`.
  Lo elegido se recuerda.
- Pone `data-theme="dark"` y `data-contrast="more"` en `<html>`; también se pueden escribir a mano
  en un contenedor, los dos en el mismo elemento.
- **La app también tiene que usar tokens**: un `#fff` o un `bg-white` propio no cambia. Texto sobre
  un relleno de color: `--lb-color-primary-foreground`, `--lb-color-success-foreground`… nunca
  blanco fijo. Sobre fotos: `--lb-color-media` y `--lb-color-on-dark`.

## Maquetación (sin escribir CSS)

`Flex`, `Stack`, `Inline`, `Center`, `Grid`/`GridItem`, `Container` y `Spacer` se configuran solo
con props. Los espacios (`gap`, `padding`, `paddingX`, `paddingY`) usan la escala `--lb-space-*`
(0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16) y **todas las props aceptan valores por punto de quiebre**
(mobile first): `{ base, sm: 640px, md: 768px, lg: 1024px, xl: 1280px }`.

| Necesito…                                   | Usa                                                                           |
| ------------------------------------------- | ----------------------------------------------------------------------------- |
| Apilar en vertical con espacio uniforme     | `<Stack gap={6}>`                                                             |
| Una fila de botones/chips que se ajusta     | `<Inline gap={2}>`; a la derecha: `<Inline justify="end">`                    |
| Logo a la izquierda y acciones a la derecha | `<Inline><Logo /><Spacer /><Button /></Inline>` o `justify="between"`         |
| Centrar vertical y horizontalmente (login)  | `<Center minHeight="screen">`                                                 |
| Columna en móvil, fila en escritorio        | `<Flex direction={{ base: "column", md: "row" }} gap={4}>`                    |
| Tarjetas en grilla que se acomodan solas    | `<Grid minItemWidth="16rem">`; columnas fijas: `columns={{ base: 1, md: 3 }}` |
| Una línea entre secciones o elementos       | `<Divider />`; en una fila: `<Divider orientation="vertical" />`              |
| Una celda que ocupa varias columnas         | `<GridItem span={2}>` (o `"full"`)                                            |
| El ancho máximo de la página                | `<Container size="lg">`                                                       |
| Ocultar algo en móvil                       | `hide={{ base: true, md: false }}`                                            |

```tsx
<Container as="main" paddingY={8}>
  <Stack gap={6}>
    <Inline justify="between">
      <h1>Clientes</h1>
      <Button variant="contained">Nuevo</Button>
    </Inline>
    <Grid columns={{ base: 1, md: 2, lg: 4 }}>
      <Card>…</Card>
      <GridItem span={{ base: "full", lg: 2 }}>
        <Card>…</Card>
      </GridItem>
    </Grid>
  </Stack>
</Container>
```

Todos aceptan `as` (`section`, `ul`, `nav`, `main`…) para usar la etiqueta HTML correcta, y
`className` solo para casos puntuales.

## Qué usar para cada cosa

| Necesito…                                                          | Usa                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| El layout de un panel (menú lateral, cabecera, contenido)          | `AppShell` (o solo `Sidebar`) en `app/(panel)/layout.tsx`, con `currentPath={usePathname()}` y `linkComponent={Link}`                                                                                                                |
| Cuenta, tema y «Cerrar sesión» al pie del menú                     | `SidebarUser` con `panel` en `sidebarFooter`: `sidebarFooter={({ collapsed }) => <SidebarUser panel name={…} detail={rol} collapsed={collapsed} onOpenProfile={…} onSignOut={salir} />}`. Una sola fila que abre «Mi cuenta» al lado |
| Opciones de la persona (contraseña, configuración, ayuda)          | `menuItems` en `SidebarUser` (dentro del panel) o `bottomSections` en `AppShell` (fijas abajo)                                                                                                                                       |
| Menú lateral con el color de la marca                              | `sidebarTone="subtle"` o `"solid"` y `sidebarColor` en `AppShell` (en `Sidebar`: `tone`, `toneColor`)                                                                                                                                |
| Secciones principales al alcance del pulgar en el celular          | `bottomNav` en `AppShell` (usa `BottomNavigation`)                                                                                                                                                                                   |
| La cabecera de cada página                                         | `PageHeader` (migas, título h1, acciones)                                                                                                                                                                                            |
| Migas de pan globales, fijas bajo la cabecera                      | `Breadcrumbs` en el `subheader` de `AppShell` (la app arma `items`; en el teléfono se pliegan en «…»)                                                                                                                                |
| Un listado de registros                                            | `DataTable` + `Pagination` (`onPageChange`) + `EmptyState`                                                                                                                                                                           |
| Alinear, centrar o distribuir bloques de una pantalla              | `Stack`, `Inline`, `Center`, `Grid`, `Container` (ver **Maquetación**)                                                                                                                                                               |
| Un formulario                                                      | `FormRow` (columnas) + campos (`TextInput`, `Textarea`, `Select`, `Autocomplete`, `DateInput`, `MoneyInput`, `Switch`…) + `FormActions`                                                                                              |
| Prefijo o sufijo pegado al campo ("S/", ".pe", "kg", botón Buscar) | `TextInput` con `startAddon` / `endAddon`                                                                                                                                                                                            |
| Elegir varias opciones de una lista corta (permisos, días)         | `CheckboxGroup` (`selectAll`, `maxSelected`, `columns`)                                                                                                                                                                              |
| Código de verificación (OTP) o PIN                                 | `PinInput` (`onComplete` para enviar; pegar el código funciona solo)                                                                                                                                                                 |
| Sí o no / activar algo al instante                                 | `CheckboxInput` / `Switch`                                                                                                                                                                                                           |
| Elegir una opción entre pocas                                      | `RadioGroup` (con etiqueta, en un formulario; `RadioButton` suelto solo para armar uno propio), `SegmentedControl` (cambiar vista o filtro)                                                                                          |
| Teléfono / documento de identidad peruano                          | `PhoneInput` (valida con `isValidPhone`) / `IdentificationInput`                                                                                                                                                                     |
| Una hora del día                                                   | `TimeInput`                                                                                                                                                                                                                          |
| Cantidades y números                                               | `NumericUpPicker` (`integerOnly` para unidades, `showSign` para graduaciones). `NumericPicker` es obsoleto                                                                                                                           |
| Un control propio o de terceros con etiqueta y error               | `FormField` (los campos de la librería ya lo traen)                                                                                                                                                                                  |
| Campos opcionales que no todos necesitan ver                       | `Collapsible`                                                                                                                                                                                                                        |
| Explicar un campo o un título                                      | `hint` del campo; en filas compactas, `InfoTip` (ⓘ, o ⚠ con `tone="warning"`)                                                                                                                                                        |
| Montos de dinero                                                   | `MoneyInput` (con `max`, usa `clampOnBlur={false}`: avisa en vez de cambiar el monto), `formatMoney()` para mostrar                                                                                                                  |
| Filtros de una lista                                               | `Filters` (los campos en un cajón, los aplicados como chips; búsqueda en `leading`, densidad en `trailing`)                                                                                                                          |
| Filas holgadas o compactas en una tabla                            | `DensityToggle` + `DataTable` con `dense` y `nowrap`                                                                                                                                                                                 |
| Listado corto o en el celular                                      | `List` + `ListItem`                                                                                                                                                                                                                  |
| Datos por niveles (ciudad → provincia → distrito)                  | `TreeView`                                                                                                                                                                                                                           |
| Que el usuario ordene elementos                                    | `DraggableList` (con `handle` si las filas llevan campos)                                                                                                                                                                            |
| Elegir el mes de trabajo                                           | `MonthNavigator`                                                                                                                                                                                                                     |
| Filtrar por un periodo (desde/hasta)                               | `DateRangePicker` (con atajos); una sola fecha: `DateInput` (`DatePicker` es obsoleto)                                                                                                                                               |
| Anti-robots en un formulario público                               | `Turnstile` (cambia `resetKey` tras cada envío)                                                                                                                                                                                      |
| Título, texto secundario, rótulo, monto                            | `Heading` (el tamaño sale de `level`) y `Text` (`size`, `tone`, `weight`, `truncate`, `numeric`), sin márgenes ni clases                                                                                                             |
| Texto solo para lectores de pantalla                               | `VisuallyHidden`                                                                                                                                                                                                                     |
| Etiqueta que se puede quitar                                       | `Chip`                                                                                                                                                                                                                               |
| Código cuyas partes significan algo (PE-10DAFFPEW-27)              | `CodeParts`                                                                                                                                                                                                                          |
| Foto o iniciales de una persona / varias                           | `Avatar` / `AvatarGroup`                                                                                                                                                                                                             |
| Ver fotos en grande, con zoom                                      | `ImageViewer`                                                                                                                                                                                                                        |
| Mostrar un estado                                                  | `Badge`                                                                                                                                                                                                                              |
| Agrupar información                                                | `Card` + `CardHeader` / `CardBody` / `CardFooter`                                                                                                                                                                                    |
| Aviso fijo en la página / mensaje del servidor                     | `Alert` / `useToast()` (ver **Mensajes**)                                                                                                                                                                                            |
| Confirmar / editar en ventana                                      | `ConfirmationDialog` / `Modal`                                                                                                                                                                                                       |
| Acción con solo un icono                                           | `IconButton` (`variant="danger"` para borrar)                                                                                                                                                                                        |
| Aclarar un botón o un dato abreviado                               | `Tooltip` (en móvil no hay hover: nada esencial ahí)                                                                                                                                                                                 |
| Secciones dentro de una página                                     | `Tabs`                                                                                                                                                                                                                               |
| Acciones de una fila                                               | `Menu` (⋮)                                                                                                                                                                                                                           |
| Historial / seguimiento de algo en orden                           | `Timeline` (la app convierte sus estados en `items`); pasos que el usuario recorre ahora: `Stepper`                                                                                                                                  |
| Resumen de datos de un registro (solo lectura)                     | `DescriptionList` (etiqueta/valor en columnas)                                                                                                                                                                                       |
| Adjuntar archivos                                                  | `FileUpload` (varios, con validación); una sola imagen con vista previa: `ImageUpload`                                                                                                                                               |
| Personas en cuadrícula (usuarios, socios, clientes)                | `UserCard`                                                                                                                                                                                                                           |
| Raíz de una app con sesión                                         | `AuthGate` envolviendo `AppShell` (ver decisión 0006)                                                                                                                                                                                |
| Login único: espera, "Cerraste sesión", error al volver            | `AuthScreen` (`busy={false}`, `description`, `action`, `tone="error"`); sin pantalla de login propia (decisión 0011)                                                                                                                 |
| Cargando                                                           | `Skeleton` (contenido), `LoadingSpinner` (botón), `OverlayLoader` (pantalla), `InlineLoader` (una zona), `ProgressBar` (avance)                                                                                                      |

```tsx
// app/(panel)/layout.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AppShell, HomeIcon, DocumentIcon } from "@rubenpazch/ui";

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      brand={<strong>Finanzas</strong>}
      currentPath={usePathname()}
      linkComponent={Link}
      storageKey="menu-finanzas"
      sections={[
        {
          items: [
            { label: "Inicio", href: "/", icon: <HomeIcon /> },
            {
              label: "Obligaciones",
              href: "/obligaciones",
              icon: <DocumentIcon />,
            },
          ],
        },
      ]}
    >
      {children}
    </AppShell>
  );
}
```

## Mensajes (regla para todas las apps)

| Situación                                                                                                                           | Cómo se muestra                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **Dentro de la app** (usuario con sesión): resultado de una acción o error del servidor ("Usuario guardado", "No se pudo eliminar") | **Toast**: `const toast = useToast(); toast.exito("…"); toast.error(err.message);`                                 |
| **Fuera de la app** (sin sesión): login, registro, recuperar contraseña                                                             | **En el formulario**: un texto con `role="alert"` bajo el botón, o `Alert` dentro del formulario. **Nunca toast.** |
| Error de un campo concreto ("Correo inválido")                                                                                      | La prop `error` del campo (`TextInput`, `Select`…), en cualquier pantalla                                          |
| Estado que describe la página y no una acción ("Esta instancia solo permite…", "Sin permisos")                                      | `Alert` en la página (`role="note"` si no debe anunciarse)                                                         |
| Confirmar algo destructivo                                                                                                          | `ConfirmationDialog`. Nunca `window.alert` ni `window.confirm`                                                     |

`AppShell` ya incluye `ToastProvider`, así que en un panel `useToast()` funciona sin configurar nada.
Salen en una franja sobre la cabecera, los paneles y los diálogos: no empujan el contenido ni tapan el menú.
`ToastBanner` (la app maneja la lista) y `ToastRegion` (dónde se pintan con
`ToastProvider placement="inline"`) son para casos especiales, igual que `PaginationItem` en la paginación.
Fuera de `AppShell` (las pantallas públicas) `useToast()` lanza un error a propósito: ahí el mensaje
va en el formulario.

```tsx
function GuardarUsuario() {
  const toast = useToast();
  async function guardar() {
    try {
      await api.guardar(datos);
      toast.exito("Usuario guardado.");
    } catch (err) {
      toast.error((err as Error).message);
    }
  }
}
```

## Valores por defecto que conviene conocer

- `DateInput` y `DatePicker` abren el calendario **a pantalla completa en celulares** (< 640 px):
  sin teclado virtual, con botón "Cerrar", y al elegir la fecha vuelven al campo. En escritorio
  siguen siendo un desplegable. Para desactivarlo: `mobileFullScreen={false}`.
- En `DateInput`, el título del mes abre la lista de años y meses. Si lo escrito no es una fecha o no
  cumple `minDate`/`maxDate`, vuelve la fecha anterior y el campo dice por qué: no repitas esa
  validación en la app.
- `NumericUpPicker` y `MoneyInput` ajustan a `min`/`max` al salir y avisan debajo del campo ("300 está
  fuera del límite: se cambió a 20.00."). Con `clampOnBlur={false}` no cambian nada: marcan error.
- El `placeholder` sale en cursiva y más claro (`--lb-color-placeholder`,
  `--lb-font-style-placeholder`) para que no parezca un dato escrito.
- `Button` es `variant="text"` (sin fondo) por defecto: el botón principal de una acción lleva
  `variant="contained"`, el secundario `variant="outlined"`. Su `type` por defecto es `"button"`:
  para enviar un formulario usa `type="submit"`.
- `Textarea` **crece con el texto** (`maxRows` pone un tope; `autoResize={false}` lo desactiva).
- `Autocomplete`, `DateInput`, `DatePicker`, `Tooltip` e `InfoTip` abren su panel por encima de
  todo: se ven completos dentro de `Modal`, `Drawer` y tablas, sin `z-index` ni `overflow` en la
  app. Escape cierra una capa a la vez.
- En el menú (`Sidebar`, `AppShell`) solo hay **un grupo abierto a la vez**.
- `AppShell` oculta la cabecera en escritorio si no recibe `title` ni `headerActions`.
- `TextInput` con `maxLength` muestra un contador de caracteres. Úsalo cuando el límite importa al
  usuario, no como validación de seguridad (esa va en el servidor).

## Textos e idioma

Sin configurar nada, todos los textos de la librería están en **castellano** y los números y fechas
con formato peruano (`es-PE`). Para otro idioma, envuelve la app **una vez**:

```tsx
import { UiLocaleProvider } from "@rubenpazch/ui";

<UiLocaleProvider locale="en">
  {" "}
  {/* "es" (por defecto) o "en" */}
  <App />
</UiLocaleProvider>;
```

- Cambia los textos de todos los componentes (botones, `aria-label`, mensajes, días y meses del
  calendario, nombres de países) y el formato de números, fechas y orden (`en-US`).
  `intlLocale="en-GB"` cambia solo el formato.
- Un texto para toda la app: `messages={{ drawer: { close: "Dismiss" } }}`.
- Un texto en un solo uso: la prop `labels` del componente (`<Drawer labels={{ close: "…" }} />`).
  Gana sobre el proveedor. Basta con las claves que cambias.
- Las secciones y claves son las de `UiMessages` (tipado); los textos por defecto se ven en
  `uiMessagesEs` y `uiMessagesEn`.
- Si la app usa `react-i18next` u otra librería, pasa su idioma al proveedor
  (`<UiLocaleProvider locale={i18n.language.startsWith("es") ? "es" : "en"}>`), no `labels` con
  `t()` en cada componente.
- Props viejas como `closeLabel`, `closeAriaLabel`, `deleteAriaLabel`, `passwordToggleLabels` u
  `openCalendarLabel` siguen funcionando, pero están obsoletas: usa `labels`.

## Iconos

Se importan por nombre (`BusIcon`, `HandshakeIcon`…) y solo los usados entran en el bundle. Búscalos
en `docs/ICONOS.md` por palabra en español. Toman el color del texto y miden `sm` (16 px), `md` (20 px) o
`lg` (24 px). Son decorativos: si el icono informa algo por sí solo, agrega el texto con `VisuallyHidden` (solo los más nuevos aceptan `title`). Si falta uno, se
agrega a la librería (`pnpm icono:nuevo`), no se dibuja en la app.

## Si falta un componente

1. Confirma en `COMPONENTES.md` que no existe (revisa también variantes de uno parecido).
2. Si es **reutilizable** (lo usarían otras apps): no lo construyas dentro de la app. Agrégalo a la
   librería [`rubenpazch/lbyte-ui-library`](https://github.com/rubenpazch/lbyte-ui-library)
   siguiendo su `AGENTS.md` (`pnpm generate-package <nombre>`), publícalo y luego úsalo aquí.
   Si no puedes hacerlo ahora, créalo en la app en `src/components/` con tokens `lb-*` y anota
   en el README de la app que debe migrarse a la librería.
3. Si es **específico de esta app** (una composición: tarjeta de una obligación, fila de una
   tabla concreta), créalo en la app **componiendo** componentes de `@rubenpazch/ui`.

## Categorías

`base` (tokens, utilidades) · `maquetacion` · `acciones` · `formularios` · `navegacion` · `retroalimentacion` ·
`presentacion` · `datos` · `iconos` · `salud` (`IdentificationInput`, que sirve en cualquier app
peruana, y los obsoletos de pacientes y recetas).
