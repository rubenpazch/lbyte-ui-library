/**
 * Una muestra por componente para el artefacto del sistema de diseño (`pnpm diseno:artefacto`).
 * Parte de los ejemplos de los README y muestra variantes donde ayudan a elegir. Lo que se abre
 * encima de la página (Modal, Drawer…) sale ya abierto.
 */
import { useState } from "react";
import type { ComponentType, ReactNode } from "react";
import * as Ui from "../src";
import * as E from "./ejemplos";

const {
  Alert,
  AppShell,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Collapsible,
  ConfirmationDialog,
  DataTable,
  Drawer,
  Grid,
  Heading,
  HomeIcon,
  IconButton,
  Inline,
  LoadingSpinner,
  Modal,
  MoneyInput,
  OverlayLoader,
  SegmentedControl,
  EditIcon,
  Sidebar,
  SidebarUser,
  Skeleton,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
  ToastBanner,
  TrashIcon,
  UserIcon,
} = Ui;

const nada = () => {};
const parrafo = "Ana Quispe tiene 2 recetas activas y un saldo de S/ 120.00.";

/** Los valores que los ejemplos dan por declarados (`declare const`). */
Object.assign(globalThis, {
  guardar: nada,
  abrir: nada,
  subir: async () => {},
  sesion: { existe: () => true, verificar: async () => ({}), login: nada },
  contenido: <Text size="sm">{parrafo}</Text>,
  clientes: [
    { id: 1, nombre: "Ana Quispe", ciudad: "Cusco" },
    { id: 2, nombre: "Luis Mamani", ciudad: "Lima" },
    { id: 3, nombre: "Rosa Huamán", ciudad: "Arequipa" },
  ],
});

const Fila = ({ children }: { children: ReactNode }) => (
  <Inline gap={2} align="center">
    {children}
  </Inline>
);

const COLORES_BOTON = [
  "primary",
  "secondary",
  "success",
  "error",
  "warning",
  "info",
] as const;

function Botones() {
  return (
    <Stack gap={4}>
      {(["contained", "outlined", "text"] as const).map((v) => (
        <Fila key={v}>
          {COLORES_BOTON.map((c) => (
            <Button key={c} variant={v} color={c}>
              {c}
            </Button>
          ))}
        </Fila>
      ))}
      <Fila>
        {(["small", "medium", "large"] as const).map((s) => (
          <Button key={s} variant="contained" size={s}>
            {s}
          </Button>
        ))}
        <Button variant="contained" disabled>
          disabled
        </Button>
        <Button variant="contained" loading>
          loading
        </Button>
      </Fila>
    </Stack>
  );
}

function Campos() {
  const [nombre, setNombre] = useState("Ana Quispe");
  const [correo, setCorreo] = useState("ana@");
  const [dominio, setDominio] = useState("optica");
  return (
    <Grid minItemWidth="14rem" gap={4}>
      <TextInput
        label="Nombre"
        value={nombre}
        onChange={setNombre}
        hint="Como figura en el DNI"
      />
      <TextInput
        label="Correo"
        value={correo}
        onChange={setCorreo}
        error="Correo inválido"
      />
      <TextInput
        label="Dominio"
        value={dominio}
        onChange={setDominio}
        endAddon=".lbyte.pe"
      />
      <TextInput label="RUC" value="20601234567" onChange={nada} disabled />
    </Grid>
  );
}

function Interruptores() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <Stack gap={3}>
      <Switch label="Enviar recordatorio" checked={a} onChange={setA} />
      <Switch label="Alto contraste" checked={b} onChange={setB} />
      <Switch label="Sin permiso" checked={false} onChange={nada} disabled />
    </Stack>
  );
}

function Vista() {
  const [vista, setVista] = useState("lista");
  return (
    <SegmentedControl
      aria-label="Vista"
      value={vista}
      onChange={setVista}
      options={[
        { value: "lista", label: "Lista" },
        { value: "tarjetas", label: "Tarjetas" },
        { value: "calendario", label: "Calendario" },
      ]}
    />
  );
}

const Contenedores = () => (
  <Stack gap={4}>
    <Inline>
      <Heading level={2}>Clientes</Heading>
      <Ui.Spacer />
      <Button variant="contained">Nuevo</Button>
    </Inline>
    <Grid columns={{ base: 1, sm: 3 }} gap={4}>
      {["Ventas", "Recetas", "Saldo"].map((t) => (
        <Card key={t}>
          <CardHeader title={t} />
          <CardBody>{parrafo}</CardBody>
        </Card>
      ))}
    </Grid>
  </Stack>
);

const Iconos = () => {
  const iconos = Object.entries(Ui).filter(([n]) => /Icon$/.test(n)) as [
    string,
    ComponentType,
  ][];
  return (
    <Grid minItemWidth="8.5rem" gap={3}>
      {iconos.map(([nombre, Icono]) => (
        <Stack key={nombre} gap={1} align="center">
          <Icono />
          <Text size="2xs" tone="muted" wrap="break" align="center">
            {nombre.replace(/Icon$/, "")}
          </Text>
        </Stack>
      ))}
    </Grid>
  );
};

export interface Muestra {
  Ver: ComponentType;
  /** Alto fijo en px, para lo que se abre encima de la página. */
  alto?: number;
  /** Ancho en px, para lo que solo existe en el celular. */
  ancho?: number;
}

const m = (Ver: ComponentType, alto?: number, ancho?: number): Muestra => ({
  Ver,
  alto,
  ancho,
});

/** Nombre del componente principal → su muestra. */
export const MUESTRAS: Record<string, Muestra> = {
  Stack: m(Contenedores),
  Button: m(Botones),
  IconButton: m(() => (
    <Fila>
      <IconButton icon={<EditIcon />} aria-label="Editar" />
      <IconButton icon={<TrashIcon />} aria-label="Eliminar" variant="danger" />
      <IconButton
        icon={<TrashIcon />}
        aria-label="Eliminar sin fondo"
        variant="danger"
        quiet
      />
      <IconButton icon={<EditIcon />} aria-label="Sin permiso" disabled />
    </Fila>
  )),
  Menu: m(E.menu, 150),
  TextInput: m(Campos),
  Textarea: m(E.TextareaEjemplo),
  Select: m(E.SelectEjemplo),
  Autocomplete: m(E.AutocompleteEjemplo),
  MoneyInput: m(() => (
    <Grid minItemWidth="14rem" gap={4}>
      <MoneyInput label="Adelanto" value={120} onChange={nada} />
      <MoneyInput
        label="Saldo"
        value={400}
        onChange={nada}
        error="Pasa el total de la venta"
      />
    </Grid>
  )),
  NumericUpPicker: m(E.NumericUpPickerEjemplo),
  DateInput: m(E.DateInputEjemplo),
  DateRangePicker: m(E.DateRangePickerEjemplo),
  TimeInput: m(E.TimeInputEjemplo),
  PhoneInput: m(E.PhoneInputEjemplo),
  IdentificationInput: m(E.IdentificationInputEjemplo),
  PinInput: m(E.PinInputEjemplo),
  CheckboxInput: m(E.CheckboxEjemplo),
  RadioGroup: m(E.RadioGroupEjemplo),
  SegmentedControl: m(Vista),
  Switch: m(Interruptores),
  FileUpload: m(E.FileUploadEjemplo),
  ImageUpload: m(E.imageUpload),
  FormField: m(E.formField),
  AppShell: m(
    () => (
      <AppShell
        brand={<strong>Óptica</strong>}
        currentPath="/clientes"
        sections={[
          {
            items: [
              { label: "Inicio", href: "#/", icon: <HomeIcon /> },
              { label: "Clientes", href: "/clientes", icon: <UserIcon /> },
            ],
          },
        ]}
        sidebarFooter={({ collapsed }) => (
          <SidebarUser name="Ana Quispe" collapsed={collapsed} />
        )}
      >
        <Contenedores />
      </AppShell>
    ),
    420,
  ),
  Sidebar: m(
    () => (
      <Sidebar
        currentPath="/clientes"
        sections={[
          {
            title: "Ventas",
            items: [
              { label: "Inicio", href: "#/", icon: <HomeIcon /> },
              { label: "Clientes", href: "/clientes", icon: <UserIcon /> },
            ],
          },
        ]}
      />
    ),
    240,
  ),
  SidebarUser: m(E.sidebarUser),
  BottomNavigation: m(E.bottomNavigation, 90, 390),
  PageHeader: m(E.pageHeader),
  Breadcrumbs: m(E.breadcrumbs),
  Tabs: m(() => (
    <Tabs
      tabs={[
        {
          id: "datos",
          label: "Datos",
          content: <Text size="sm">{parrafo}</Text>,
        },
        { id: "historial", label: "Historial", content: null },
        { id: "pagos", label: "Pagos", content: null, disabled: true },
      ]}
    />
  )),
  Stepper: m(E.stepper),
  Pagination: m(E.PaginationEjemplo),
  MonthNavigator: m(E.MonthNavigatorEjemplo),
  Drawer: m(
    () => (
      <Drawer open onClose={nada} title="Nuevo cliente">
        <TextInput label="Nombre" value="" onChange={nada} />
      </Drawer>
    ),
    360,
  ),
  Modal: m(
    () => (
      <Modal
        open
        onClose={nada}
        title="Editar cliente"
        description="Los cambios se ven en todas sus recetas."
        footer={
          <>
            <Button variant="outlined">Cancelar</Button>
            <Button variant="contained">Guardar</Button>
          </>
        }
      >
        <TextInput label="Nombre" value="Ana Quispe" onChange={nada} />
      </Modal>
    ),
    380,
  ),
  ConfirmationDialog: m(
    () => (
      <ConfirmationDialog
        open
        title="Eliminar cliente"
        message="Se borrarán también sus recetas."
        onConfirm={nada}
        onCancel={nada}
      />
    ),
    300,
  ),
  Alert: m(() => (
    <Stack gap={3}>
      <Alert variant="success" title="Venta registrada">
        La boleta se envió al correo del cliente.
      </Alert>
      <Alert variant="info" title="Caja abierta desde las 8:05">
        Ciérrala al terminar el día.
      </Alert>
      <Alert variant="warning" title="Falta el documento">
        Sin DNI no se puede emitir la boleta.
      </Alert>
      <Alert variant="danger" title="No se pudo guardar">
        Revisa tu conexión e inténtalo de nuevo.
      </Alert>
    </Stack>
  )),
  ToastBanner: m(() => (
    <ToastBanner
      toasts={[
        { id: "1", type: "success", message: "Cliente guardado" },
        { id: "2", type: "error", message: "No se pudo eliminar" },
      ]}
      onClose={nada}
    />
  )),
  EmptyState: m(E.emptyState),
  Skeleton: m(() => <Skeleton variant="text" lines={3} />),
  LoadingSpinner: m(() => <LoadingSpinner message="Cargando clientes" />),
  OverlayLoader: m(
    () => <OverlayLoader open title="Guardando la venta" />,
    240,
  ),
  ProgressBar: m(E.progressBar),
  InfoTip: m(E.infoTip),
  Tooltip: m(E.tooltip),
  Heading: m(() => (
    <Stack gap={3}>
      {([1, 2, 3, 4, 5, 6] as const).map((n) => (
        <Heading key={n} level={n}>
          Título de nivel {n}
        </Heading>
      ))}
    </Stack>
  )),
  Text: m(() => (
    <Stack gap={2}>
      <Text size="md">Lectura larga: {parrafo}</Text>
      <Text size="sm">Interfaz: {parrafo}</Text>
      <Text size="xs" tone="muted">
        Ayuda: ocho dígitos, sin puntos
      </Text>
      <Text size="xs" weight="semibold" tone="muted" caps>
        Vencimiento
      </Text>
      <Text size="2xl" weight="semibold" numeric>
        S/ 1,284.50
      </Text>
      <Fila>
        {(["success", "warning", "danger", "info", "violet"] as const).map(
          (t) => (
            <Text key={t} as="span" size="sm" weight="medium" tone={t}>
              {t}
            </Text>
          ),
        )}
      </Fila>
    </Stack>
  )),
  Card: m(() => (
    <Grid minItemWidth="14rem" gap={4}>
      <Card>
        <CardHeader title="Caja de hoy" />
        <CardBody>3 ventas, S/ 540.00</CardBody>
      </Card>
      <Card variant="elevated">
        <CardHeader title="Recetas" />
        <CardBody>2 por entregar</CardBody>
      </Card>
    </Grid>
  )),
  Badge: m(() => (
    <Fila>
      <Badge color="success">Pagado</Badge>
      <Badge color="warning">Por vencer</Badge>
      <Badge color="danger">Vencido</Badge>
      <Badge color="info">En taller</Badge>
      <Badge color="violet">Convenio</Badge>
    </Fila>
  )),
  Chip: m(() => (
    <Stack gap={3}>
      {(["filled", "soft", "outlined"] as const).map((v) => (
        <Fila key={v}>
          {(
            [
              "default",
              "primary",
              "success",
              "warning",
              "error",
              "info",
            ] as const
          ).map((c) => (
            <Chip key={c} label={c} color={c} variant={v} />
          ))}
          <Chip label="Ciudad: Cusco" variant={v} onDelete={nada} />
        </Fila>
      ))}
    </Stack>
  )),
  Avatar: m(() => (
    <Inline gap={6} align="center">
      <Avatar alt="Ana Quispe" />
      <AvatarGroup max={3}>
        {["Ana Quispe", "Luis Mamani", "Rosa Huamán", "José Rojas"].map((n) => (
          <Avatar key={n} alt={n} />
        ))}
      </AvatarGroup>
    </Inline>
  )),
  UserCard: m(E.userCard),
  InfoRow: m(E.infoRow),
  DescriptionList: m(E.descriptionList),
  CodeParts: m(E.codeParts),
  Collapsible: m(() => (
    <Collapsible title="Datos opcionales" defaultOpen>
      <Text size="sm">{parrafo}</Text>
    </Collapsible>
  )),
  List: m(E.list),
  Timeline: m(E.timeline),
  DataTable: m(() => (
    <DataTable
      caption="Ventas de hoy"
      rows={[
        { id: 1, cliente: "Ana Quispe", estado: "Pagado", total: "S/ 370.00" },
        {
          id: 2,
          cliente: "Luis Mamani",
          estado: "Pendiente",
          total: "S/ 120.00",
        },
        { id: 3, cliente: "Rosa Huamán", estado: "Pagado", total: "S/ 50.00" },
      ]}
      getRowId={(v) => v.id}
      columns={[
        { key: "cliente", header: "Cliente", render: (v) => v.cliente },
        {
          key: "estado",
          header: "Estado",
          render: (v) => (
            <Badge color={v.estado === "Pagado" ? "success" : "warning"}>
              {v.estado}
            </Badge>
          ),
        },
        {
          key: "total",
          header: "Total",
          align: "right",
          render: (v) => v.total,
        },
      ]}
    />
  )),
  Filters: m(E.FiltersEjemplo),
  DensityToggle: m(E.DensityToggleEjemplo),
  TreeView: m(E.treeView),
  DraggableList: m(E.DraggableListEjemplo),
  Iconos: m(Iconos),
};
