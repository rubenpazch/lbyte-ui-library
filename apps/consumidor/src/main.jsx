import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Alert,
  applyStoredTheme,
  Autocomplete,
  Badge,
  Button,
  Card,
  CardBody,
  CheckboxInput,
  Chip,
  ChevronIcon,
  Container,
  DateInput,
  Drawer,
  IconButton,
  Inline,
  Modal,
  MoneyInput,
  NumericPicker,
  NumericUpPicker,
  Pagination,
  PhoneInput,
  ProgressBar,
  RadioGroup,
  SegmentedControl,
  Select,
  SpinnerIcon,
  Stack,
  Switch,
  Textarea,
  TextInput,
  TrashIcon,
  UiThemeProvider,
  useUiTheme,
} from "@rubenpazch/ui";
import "@rubenpazch/ui/tokens.css";
import "@rubenpazch/ui/reset.css";
import "@rubenpazch/ui/base.css";

applyStoredTheme();

function Apariencia() {
  const { theme, setTheme, contrast, setContrast } = useUiTheme();
  return (
    <Inline gap={4}>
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
      <Switch
        label="Alto contraste"
        checked={contrast === "more"}
        onChange={(si) => setContrast(si ? "more" : "normal")}
      />
    </Inline>
  );
}

const CIUDADES = [
  { value: "cusco", label: "Cusco" },
  { value: "lima", label: "Lima" },
];

function App() {
  const [monto, setMonto] = useState(70);
  const [cantidad, setCantidad] = useState("70");
  const [piso, setPiso] = useState("2");
  const [fecha, setFecha] = useState("");
  const [ciudad, setCiudad] = useState("cusco");
  const [telefono, setTelefono] = useState("");
  const [nota, setNota] = useState("");
  const [turno, setTurno] = useState("am");
  const [acepta, setAcepta] = useState(true);
  const [pagina, setPagina] = useState(2);
  const [modal, setModal] = useState(false);
  const [cajon, setCajon] = useState(false);
  return (
    <Container as="main" paddingY={6}>
      <Stack gap={6}>
        <h1>App de prueba</h1>
        <Apariencia />
        <Inline gap={2}>
          <Button variant="contained">Guardar</Button>
          <Button variant="contained" color="success">
            Aprobar
          </Button>
          <Button variant="contained" color="error">
            Eliminar
          </Button>
          <Button variant="outlined" onClick={() => setModal(true)}>
            Abrir modal
          </Button>
          <Button variant="text" onClick={() => setCajon(true)}>
            Abrir cajón
          </Button>
          <IconButton
            icon={<TrashIcon />}
            aria-label="Borrar"
            variant="danger"
          />
          <IconButton icon={<TrashIcon />} aria-label="Quitar" filled />
          <IconButton icon={<TrashIcon />} aria-label="Descartar" />
          <IconButton icon={<TrashIcon />} aria-label="Ocultar" quiet />
        </Inline>
        <Inline gap={2}>
          <Badge color="success">Pagado</Badge>
          <Badge color="warning">Pendiente</Badge>
          <Chip label="Cusco" color="primary" onDelete={() => {}} />
          <span data-testid="flecha">
            <ChevronIcon direction="right" />
          </span>
          <span data-testid="girador">
            <SpinnerIcon />
          </span>
        </Inline>
        <Alert variant="info">Mensaje informativo</Alert>
        <Alert variant="danger">No se pudo guardar</Alert>
        <Card>
          <CardBody>
            <Stack gap={4}>
              <TextInput
                label="Nombre"
                placeholder="Nombre y apellido"
                value={nota}
                onChange={setNota}
              />
              <MoneyInput
                label="Adelanto"
                value={monto}
                onChange={setMonto}
                max={370}
                clampOnBlur={false}
              />
              <NumericUpPicker
                label="Cantidad"
                value={cantidad}
                onChange={setCantidad}
                min={0}
                max={370}
                clampOnBlur={false}
              />
              <NumericPicker
                label="Piso"
                value={piso}
                onChange={setPiso}
                min={0}
                max={9}
              />
              <TextInput
                label="Clave"
                type="password"
                value={nota}
                onChange={setNota}
              />
              <Autocomplete
                label="Ciudad"
                value={ciudad}
                onChange={setCiudad}
                options={CIUDADES}
              />
              <Select
                label="Destino"
                value={ciudad}
                onChange={setCiudad}
                options={CIUDADES}
              />
              <PhoneInput
                label="Teléfono"
                value={telefono}
                onChange={setTelefono}
              />
              <Textarea label="Nota" value={nota} onChange={setNota} />
              <CheckboxInput
                label="Acepto"
                checked={acepta}
                onChange={setAcepta}
              />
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
            </Stack>
          </CardBody>
        </Card>
        <ProgressBar value={40} label="Avance" />
        <Pagination page={pagina} count={5} onChange={(_, p) => setPagina(p)} />
        {/* Al final: al enfocarlo abre su calendario, con decenas de paradas de teclado. */}
        <DateInput label="Entrega" value={fecha} onChange={setFecha} />
      </Stack>
      <Modal open={modal} onClose={() => setModal(false)} title="Detalle">
        <Autocomplete
          label="Ciudad del modal"
          value=""
          onChange={() => {}}
          options={CIUDADES}
        />
      </Modal>
      <Drawer isOpen={cajon} onClose={() => setCajon(false)} title="Cajón">
        Contenido del cajón
      </Drawer>
    </Container>
  );
}

createRoot(document.getElementById("raiz")).render(
  <StrictMode>
    <UiThemeProvider defaultTheme="light" defaultContrast="normal">
      <App />
    </UiThemeProvider>
  </StrictMode>,
);
