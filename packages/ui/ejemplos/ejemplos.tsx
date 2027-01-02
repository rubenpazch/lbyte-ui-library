/**
 * Un ejemplo corto y real por paquete. `pnpm catalogo` copia cada región al README del paquete y a
 * docs/COMPONENTES.md, y `pnpm --filter @rubenpazch/ui ejemplos:check` los compila: si una prop
 * cambia, el ejemplo falla en vez de quedar viejo. Una región por paquete: `// #region <carpeta>`.
 */
import { useState } from "react";
import * as Ui from "../src";
import type { DateRange, Density } from "../src";

const {
  Alert,
  AppShell,
  AuthGate,
  Autocomplete,
  Avatar,
  AvatarGroup,
  Badge,
  BottomNavigation,
  Breadcrumbs,
  Button,
  Card,
  CardBody,
  CardHeader,
  CheckboxGroup,
  CheckboxInput,
  Chip,
  CodeParts,
  Collapsible,
  ConfirmationDialog,
  DataTable,
  DateInput,
  DatePicker,
  DateRangePicker,
  DensityToggle,
  DescriptionList,
  DraggableList,
  Drawer,
  EmptyState,
  FileUpload,
  Filters,
  FormActions,
  FormField,
  FormRow,
  Heading,
  IconButton,
  IdentificationInput,
  ImageUpload,
  ImageViewer,
  InfoRow,
  InfoTip,
  Inline,
  List,
  ListItem,
  LoadingSpinner,
  Menu,
  Modal,
  MoneyInput,
  MonthNavigator,
  NumericPicker,
  NumericUpPicker,
  OverlayLoader,
  PageHeader,
  Pagination,
  PhoneInput,
  PinInput,
  ProgressBar,
  RadioGroup,
  SegmentedControl,
  Select,
  Sidebar,
  SidebarUser,
  Skeleton,
  Spacer,
  Stack,
  Stepper,
  Switch,
  Tabs,
  Text,
  Textarea,
  TextInput,
  Timeline,
  TimeInput,
  Tooltip,
  TrashIcon,
  TreeView,
  Turnstile,
  UserCard,
  UserIcon,
  useToast,
  useUiTheme,
} = Ui;

declare const guardar: () => void;
declare const abrir: (id: string) => void;
declare const subir: (file: File) => Promise<void>;
declare const sesion: {
  existe: () => boolean;
  verificar: () => Promise<{ nombre: string }>;
  login: () => void;
};
declare const contenido: React.ReactNode;
declare const clientes: { id: number; nombre: string; ciudad: string }[];

export const alert = () => (
  // #region alert
  <Alert variant="danger" title="No se pudo guardar">
    Revisa tu conexión e inténtalo de nuevo.
  </Alert>
  // #endregion
);

export const appShell = () => (
  // #region app-shell
  <AppShell
    sections={[
      { items: [{ label: "Clientes", href: "/clientes", icon: <UserIcon /> }] },
    ]}
    currentPath="/clientes"
    sidebarFooter={({ collapsed }) => (
      <SidebarUser name="Ana Quispe" collapsed={collapsed} />
    )}
  >
    {contenido}
  </AppShell>
  // #endregion
);

export const authGate = () => (
  // #region auth-gate
  <AuthGate
    hasSession={sesion.existe}
    verify={sesion.verificar}
    onUnauthenticated={sesion.login}
  >
    {contenido}
  </AuthGate>
  // #endregion
);

export function AutocompleteEjemplo() {
  // #region autocomplete
  const [ciudad, setCiudad] = useState<string | number | null>(null);
  return (
    <Autocomplete
      label="Ciudad"
      value={ciudad}
      onChange={setCiudad}
      options={[
        { value: "cusco", label: "Cusco" },
        { value: "lima", label: "Lima", description: "Costa" },
      ]}
    />
  );
  // #endregion
}

export const avatar = () => (
  // #region avatar
  <AvatarGroup max={3}>
    <Avatar alt="Ana Quispe" />
    <Avatar alt="Luis Mamani" src="/fotos/luis.jpg" />
  </AvatarGroup>
  // #endregion
);

export const badge = () => (
  // #region badge
  <Badge color="success">Pagado</Badge>
  // #endregion
);

export const bottomNavigation = () => (
  // #region bottom-navigation
  <BottomNavigation
    currentPath="/clientes"
    items={[
      { label: "Inicio", href: "/", icon: <UserIcon /> },
      { label: "Clientes", href: "/clientes", icon: <UserIcon /> },
    ]}
  />
  // #endregion
);

export const breadcrumbs = () => (
  // #region breadcrumbs
  <Breadcrumbs
    items={[{ label: "Clientes", href: "/clientes" }, { label: "Ana Quispe" }]}
  />
  // #endregion
);

export const button = () => (
  // #region button
  <Inline gap={2}>
    <Button variant="contained" onClick={guardar}>
      Guardar
    </Button>
    <Button variant="outlined">Cancelar</Button>
  </Inline>
  // #endregion
);

export const card = () => (
  // #region card
  <Card>
    <CardHeader title="Resumen" />
    <CardBody>3 ventas hoy</CardBody>
  </Card>
  // #endregion
);

export function CheckboxEjemplo() {
  // #region checkbox-input
  const [acepto, setAcepto] = useState(false);
  const [dias, setDias] = useState<string[]>(["lun"]);
  return (
    <Stack gap={4}>
      <CheckboxInput
        label="Acepto las condiciones"
        checked={acepto}
        onChange={setAcepto}
      />
      <CheckboxGroup
        label="Días de atención"
        value={dias}
        onChange={setDias}
        options={[
          { value: "lun", label: "Lunes" },
          { value: "mar", label: "Martes" },
        ]}
      />
    </Stack>
  );
  // #endregion
}

export const chip = () => (
  // #region chip
  <Chip
    label="Ciudad: Cusco"
    color="primary"
    variant="soft"
    onDelete={() => abrir("ciudad")}
  />
  // #endregion
);

export const codeParts = () => (
  // #region code-parts
  <CodeParts
    parts={[
      { text: "PE", tone: "blue" },
      { text: "27", tone: "muted" },
    ]}
  />
  // #endregion
);

export const collapsible = () => (
  // #region collapsible
  <Collapsible title="Datos opcionales">{contenido}</Collapsible>
  // #endregion
);

export function ConfirmationDialogEjemplo() {
  // #region confirmation-dialog
  const [abierto, setAbierto] = useState(false);
  return (
    <ConfirmationDialog
      open={abierto}
      title="Eliminar cliente"
      message="Se borrarán también sus recetas."
      onConfirm={guardar}
      onCancel={() => setAbierto(false)}
    />
  );
  // #endregion
}

export const dataTable = () => (
  // #region data-table
  <DataTable
    caption="Clientes"
    rows={clientes}
    getRowId={(c) => c.id}
    columns={[
      { key: "nombre", header: "Nombre", render: (c) => c.nombre },
      { key: "ciudad", header: "Ciudad", render: (c) => c.ciudad },
    ]}
  />
  // #endregion
);

export function DateInputEjemplo() {
  // #region date-input
  const [fecha, setFecha] = useState(""); // "2026-12-31"
  return (
    <DateInput label="Fecha de entrega" value={fecha} onChange={setFecha} />
  );
  // #endregion
}

export function DatePickerEjemplo() {
  // #region date-picker
  const [fecha, setFecha] = useState(""); // "2026-12-31"
  return (
    <DatePicker label="Fecha de nacimiento" value={fecha} onChange={setFecha} />
  );
  // #endregion
}

export function DateRangePickerEjemplo() {
  // #region date-range-picker
  const [periodo, setPeriodo] = useState<DateRange>({ from: "", to: "" });
  return (
    <DateRangePicker label="Periodo" value={periodo} onChange={setPeriodo} />
  );
  // #endregion
}

export function DensityToggleEjemplo() {
  // #region density-toggle
  const [densidad, setDensidad] = useState<Density>("comfortable");
  return <DensityToggle value={densidad} onChange={setDensidad} />;
  // #endregion
}

export const descriptionList = () => (
  // #region description-list
  <DescriptionList
    items={[
      { label: "Documento", value: "DNI 45678912" },
      { label: "Ciudad", value: "Cusco" },
    ]}
  />
  // #endregion
);

export function DraggableListEjemplo() {
  // #region draggable-list
  const [pasos, setPasos] = useState([
    { id: 1, nombre: "Medir" },
    { id: 2, nombre: "Cortar" },
  ]);
  return (
    <DraggableList
      items={pasos}
      getItemId={(p) => p.id}
      onReorder={setPasos}
      renderItem={(p) => p.nombre}
    />
  );
  // #endregion
}

export function DrawerEjemplo() {
  // #region drawer
  const [abierto, setAbierto] = useState(false);
  return (
    <Drawer
      open={abierto}
      onClose={() => setAbierto(false)}
      title="Nuevo cliente"
    >
      {contenido}
    </Drawer>
  );
  // #endregion
}

export const emptyState = () => (
  // #region empty-state
  <EmptyState
    title="Aún no hay clientes"
    description="Registra el primero para empezar."
    action={<Button variant="contained">Nuevo cliente</Button>}
  />
  // #endregion
);

export function FileUploadEjemplo() {
  // #region file-upload
  const [archivos, setArchivos] = useState<File[]>([]);
  return (
    <FileUpload label="Adjuntos" value={archivos} onChange={setArchivos} />
  );
  // #endregion
}

export function FiltersEjemplo() {
  // #region filters
  const [ciudad, setCiudad] = useState("cusco");
  return (
    <Filters
      applied={
        ciudad
          ? [
              {
                id: "ciudad",
                label: `Ciudad: ${ciudad}`,
                onRemove: () => setCiudad(""),
              },
            ]
          : []
      }
      onClearAll={() => setCiudad("")}
    >
      <TextInput label="Ciudad" value={ciudad} onChange={setCiudad} />
    </Filters>
  );
  // #endregion
}

export const formField = () => (
  // #region form-field
  <>
    <FormRow>
      <FormField label="Color" hint="El de la montura">
        <input type="color" />
      </FormField>
    </FormRow>
    <FormActions>
      <Button variant="contained">Guardar</Button>
    </FormActions>
  </>
  // #endregion
);

export const iconButton = () => (
  // #region icon-button
  <IconButton
    icon={<TrashIcon />}
    aria-label="Eliminar cliente"
    tooltip="Eliminar"
    variant="danger"
    quiet
  />
  // #endregion
);

export function IdentificationInputEjemplo() {
  // #region identification-input
  const [tipo, setTipo] = useState<"dni" | "ce" | "passport" | null>("dni");
  const [numero, setNumero] = useState("");
  return (
    <IdentificationInput
      documentType={tipo}
      onDocumentTypeChange={setTipo}
      identificationNumber={numero}
      onIdentificationNumberChange={setNumero}
    />
  );
  // #endregion
}

export const imageUpload = () => (
  // #region image-upload
  <ImageUpload label="Foto de la receta" onUpload={subir} />
  // #endregion
);

export function ImageViewerEjemplo() {
  // #region image-viewer
  const [abierto, setAbierto] = useState(true);
  return abierto ? (
    <ImageViewer
      images={[{ src: "/fotos/receta.jpg", caption: "Receta del 3 de marzo" }]}
      onClose={() => setAbierto(false)}
    />
  ) : null;
  // #endregion
}

export const infoRow = () => (
  // #region info-row
  <InfoRow icon={<UserIcon />} label="Cliente" value="Ana Quispe" />
  // #endregion
);

export const infoTip = () => (
  // #region info-tip
  <InfoTip text="Se calcula con el tipo de cambio del día." />
  // #endregion
);

export const layout = () => (
  // #region layout
  <Stack gap={6}>
    <Inline>
      <Heading level={1}>Clientes</Heading>
      <Spacer />
      <Button variant="contained">Nuevo</Button>
    </Inline>
    {contenido}
  </Stack>
  // #endregion
);

export const list = () => (
  // #region list
  <List>
    <ListItem
      title="Ana Quispe"
      description="Cusco"
      onClick={() => abrir("ana")}
    />
    <ListItem title="Luis Mamani" description="Lima" muted />
  </List>
  // #endregion
);

export const loadingSpinner = () => (
  // #region loading-spinner
  <LoadingSpinner message="Cargando clientes" />
  // #endregion
);

export const menu = () => (
  // #region menu
  <Menu
    items={[
      { label: "Editar", onSelect: () => abrir("editar") },
      { label: "Eliminar", onSelect: () => abrir("eliminar"), danger: true },
    ]}
  />
  // #endregion
);

export function ModalEjemplo() {
  // #region modal
  const [abierto, setAbierto] = useState(false);
  return (
    <Modal
      open={abierto}
      onClose={() => setAbierto(false)}
      title="Editar cliente"
      footer={<Button variant="contained">Guardar</Button>}
    >
      {contenido}
    </Modal>
  );
  // #endregion
}

export function MoneyInputEjemplo() {
  // #region money-input
  const [adelanto, setAdelanto] = useState<number | null>(null);
  // clampOnBlur={false}: si el monto pasa el total, se avisa; nunca se cambia por otro.
  return (
    <MoneyInput
      label="Adelanto"
      value={adelanto}
      onChange={setAdelanto}
      max={370}
      clampOnBlur={false}
    />
  );
  // #endregion
}

export function MonthNavigatorEjemplo() {
  // #region month-navigator
  const [mes, setMes] = useState("2026-12");
  return <MonthNavigator value={mes} onChange={setMes} />;
  // #endregion
}

export function NumericPickerEjemplo() {
  // #region NumericPicker
  const [cantidad, setCantidad] = useState("1");
  return (
    <NumericPicker
      label="Cantidad"
      value={cantidad}
      onChange={setCantidad}
      min={1}
    />
  );
  // #endregion
}

export function NumericUpPickerEjemplo() {
  // #region NumericUpPicker
  const [esfera, setEsfera] = useState("-1.25");
  return (
    <NumericUpPicker
      label="Esfera"
      value={esfera}
      onChange={setEsfera}
      min={-20}
      max={20}
      step={0.25}
      showSign
    />
  );
  // #endregion
}

export const overlayLoader = () => (
  // #region overlay-loader
  <OverlayLoader open title="Guardando la venta" />
  // #endregion
);

export const pageHeader = () => (
  // #region page-header
  <PageHeader
    title="Clientes"
    breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Clientes" }]}
    actions={<Button variant="contained">Nuevo</Button>}
  />
  // #endregion
);

export function PaginationEjemplo() {
  // #region pagination
  const [pagina, setPagina] = useState(1);
  return (
    <Pagination
      page={pagina}
      count={8}
      onPageChange={setPagina}
      totalCount={230}
      pageSize={30}
    />
  );
  // #endregion
}

export function PhoneInputEjemplo() {
  // #region phone-input
  const [pais, setPais] = useState("PE");
  const [telefono, setTelefono] = useState("");
  return (
    <PhoneInput
      country={pais}
      onCountryChange={setPais}
      value={telefono}
      onChange={setTelefono}
    />
  );
  // #endregion
}

export function PinInputEjemplo() {
  // #region pin-input
  const [codigo, setCodigo] = useState("");
  return (
    <PinInput
      label="Código"
      value={codigo}
      onChange={setCodigo}
      onComplete={guardar}
    />
  );
  // #endregion
}

export const progressBar = () => (
  // #region progress-bar
  <ProgressBar label="Subiendo archivos" value={40} showValue />
  // #endregion
);

export function RadioGroupEjemplo() {
  // #region radio-button
  const [turno, setTurno] = useState("am");
  return (
    <RadioGroup
      label="Turno"
      name="turno"
      value={turno}
      onChange={setTurno}
      options={[
        { value: "am", label: "Mañana" },
        { value: "pm", label: "Tarde" },
      ]}
    />
  );
  // #endregion
}

export function SegmentedControlEjemplo() {
  // #region segmented-control
  const { theme, setTheme } = useUiTheme();
  return (
    <SegmentedControl
      aria-label="Tema"
      value={theme}
      onChange={setTheme}
      options={[
        { value: "light", label: "Claro" },
        { value: "dark", label: "Oscuro" },
        { value: "system", label: "Sistema" },
      ]}
    />
  );
  // #endregion
}

export function SelectEjemplo() {
  // #region select
  const [moneda, setMoneda] = useState("PEN");
  return (
    <Select
      label="Moneda"
      value={moneda}
      onChange={setMoneda}
      options={[
        { value: "PEN", label: "Soles" },
        { value: "USD", label: "Dólares" },
      ]}
    />
  );
  // #endregion
}

export const sidebar = () => (
  // #region sidebar
  <Sidebar
    currentPath="/clientes"
    sections={[
      {
        title: "Ventas",
        items: [{ label: "Clientes", href: "/clientes", icon: <UserIcon /> }],
      },
    ]}
  />
  // #endregion
);

export const sidebarUser = () => (
  // #region sidebar-user
  <SidebarUser
    name="Ana Quispe"
    detail="Administradora"
    panel
    onOpenProfile={() => {}}
    onSignOut={sesion.login}
  />
  // #endregion
);

export const skeleton = () => (
  // #region skeleton
  <Skeleton variant="text" lines={3} />
  // #endregion
);

export const stepper = () => (
  // #region stepper
  <Stepper
    currentStep={2}
    steps={[
      { number: 1, title: "Cliente" },
      { number: 2, title: "Pago" },
    ]}
  />
  // #endregion
);

export function SwitchEjemplo() {
  // #region switch
  const { contrast, setContrast } = useUiTheme();
  return (
    <Switch
      label="Alto contraste"
      checked={contrast === "more"}
      onChange={(activo) => setContrast(activo ? "more" : "normal")}
    />
  );
  // #endregion
}

export const tabs = () => (
  // #region tabs
  <Tabs
    tabs={[
      { id: "datos", label: "Datos", content: contenido },
      { id: "historial", label: "Historial", content: contenido },
    ]}
  />
  // #endregion
);

export const text = () => (
  // #region text
  <Stack gap={1}>
    <Heading level={2}>Ventas del día</Heading>
    <Text tone="muted" size="sm">
      Actualizado hace un momento
    </Text>
  </Stack>
  // #endregion
);

export function TextInputEjemplo() {
  // #region text-input
  const [correo, setCorreo] = useState("");
  return (
    <TextInput
      label="Correo"
      type="email"
      value={correo}
      onChange={setCorreo}
      required
    />
  );
  // #endregion
}

export function TextareaEjemplo() {
  // #region textarea
  const [nota, setNota] = useState("");
  return (
    <Textarea
      label="Observaciones"
      value={nota}
      onChange={setNota}
      maxRows={6}
    />
  );
  // #endregion
}

export function TimeInputEjemplo() {
  // #region time-input
  const [hora, setHora] = useState("09:30");
  return <TimeInput label="Hora de recojo" value={hora} onChange={setHora} />;
  // #endregion
}

export const timeline = () => (
  // #region timeline
  <Timeline
    items={[
      { id: 1, title: "Pedido recibido", date: "3 mar" },
      { id: 2, title: "En taller", date: "4 mar" },
    ]}
  />
  // #endregion
);

export function ToastEjemplo() {
  // #region toast
  // <ToastProvider> va una vez en la raíz de la app.
  const toast = useToast();
  return (
    <Button onClick={() => toast.exito("Cliente guardado")}>Guardar</Button>
  );
  // #endregion
}

export const tooltip = () => (
  // #region tooltip
  <Tooltip content="Incluye el IGV">
    <span>S/ 118.00</span>
  </Tooltip>
  // #endregion
);

export const treeView = () => (
  // #region tree-view
  <TreeView
    label="Ubicaciones"
    nodes={[
      {
        id: "cusco",
        label: "Cusco",
        children: [{ id: "urubamba", label: "Urubamba" }],
      },
    ]}
  />
  // #endregion
);

export function TurnstileEjemplo() {
  // #region turnstile
  const [token, setToken] = useState("");
  return (
    <>
      <Turnstile siteKey="0x4AAA…" onToken={setToken} />
      <Button disabled={!token}>Enviar</Button>
    </>
  );
  // #endregion
}

export const userCard = () => (
  // #region user-card
  <UserCard
    name="Ana Quispe"
    subtitle="ana@ejemplo.pe"
    menuItems={[{ label: "Editar", onSelect: () => abrir("ana") }]}
  />
  // #endregion
);
