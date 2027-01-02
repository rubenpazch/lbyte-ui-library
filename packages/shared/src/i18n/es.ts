/**
 * Diccionario en castellano: la fuente de verdad de todos los textos de la librería.
 * Cada sección es un componente; las claves son las de su prop `labels`.
 * Los textos con datos usan marcadores `{nombre}` (ver `formatMessage`).
 *
 * Al agregar un texto aquí, agrégalo también en `en.ts` (TypeScript lo exige).
 */
export const es = {
  alert: {
    close: "Cerrar aviso",
  },
  appShell: {
    openMenu: "Abrir menú",
    skipToContent: "Saltar al contenido",
    bottomNav: "Secciones principales",
    loading: "Cargando…",
    more: "Más",
  },
  authGate: {
    verifying: "Verificando sesión…",
    redirecting: "Redirigiendo al inicio de sesión…",
    expired: "Tu sesión terminó. Redirigiendo al inicio de sesión…",
  },
  autocomplete: {
    placeholder: "Buscar o seleccionar…",
    create: "Crear",
    noResults: "Sin resultados",
    loading: "Cargando…",
    clear: "Quitar selección",
    open: "Abrir lista",
    close: "Cerrar lista",
  },
  bottomNavigation: {
    label: "Navegación principal",
  },
  breadcrumbs: {
    navigation: "Migas de pan",
    showMore: "Mostrar más",
  },
  checkboxGroup: {
    selectAll: "Seleccionar todos",
  },
  chip: {
    delete: "Quitar",
  },
  confirmationDialog: {
    confirm: "Confirmar",
    cancel: "Cancelar",
  },
  dataTable: {
    empty: "No hay registros",
    loading: "Cargando…",
  },
  dateInput: {
    openCalendar: "Abrir calendario",
    previousMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    today: "Hoy",
    clear: "Limpiar",
    calendar: "Calendario",
    close: "Cerrar",
    chooseMonth: "elegir año y mes",
    previousYear: "Año anterior",
    nextYear: "Año siguiente",
    previousYears: "Años anteriores",
    nextYears: "Años siguientes",
    invalid: "«{typed}» no es una fecha válida.",
    outOfRange: "{typed} no se puede elegir: debe estar entre {min} y {max}.",
    belowMin: "{typed} no se puede elegir: la primera fecha es {min}.",
    aboveMax: "{typed} no se puede elegir: la última fecha es {max}.",
  },
  datePicker: {
    title: "Elegir fecha",
    openCalendar: "Abrir calendario",
    today: "Hoy",
    clear: "Limpiar",
    close: "Cerrar",
    required: "Este campo es obligatorio",
    previousMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    previousYear: "Año anterior",
    nextYear: "Año siguiente",
    previousDecade: "Década anterior",
    nextDecade: "Década siguiente",
  },
  dateRangePicker: {
    from: "Desde",
    to: "Hasta",
    order: "La fecha final no puede ser anterior a la inicial.",
    presets: "Periodos rápidos",
    today: "Hoy",
    last7Days: "Últimos 7 días",
    last30Days: "Últimos 30 días",
    thisMonth: "Este mes",
    previousMonth: "Mes anterior",
    thisYear: "Este año",
  },
  densityToggle: {
    label: "Densidad de las filas",
    comfortable: "Cómoda",
    compact: "Compacta",
  },
  descriptionList: {
    empty: "Sin datos.",
  },
  draggableList: {
    handle: "Arrastrar para mover",
    handleNamed: "Mover «{label}»",
  },
  drawer: {
    close: "Cerrar",
  },
  fileUpload: {
    drop: "Arrastra los archivos aquí",
    choose: "Elegir archivos",
    dropActive: "Suelta para agregarlos",
    remove: "Quitar {name}",
    invalidType: "{name}: tipo de archivo no permitido",
    tooLarge: "{name}: pesa {size} MB (máximo {max} MB)",
    tooMany: "Máximo {max} archivos",
    duplicate: "{name}: ya está en la lista",
    maxSize: "{size} MB",
    list: "Archivos elegidos",
    listNamed: "{label}: archivos elegidos",
  },
  filters: {
    open: "Filtros",
    openCount: "Filtros ({count})",
    title: "Filtros",
    applied: "Filtros aplicados",
    remove: "Quitar filtro: {label}",
    clearAll: "Quitar todos los filtros",
    done: "Listo",
  },
  identificationInput: {
    documentType: "Tipo de documento",
    selectDocumentType: "Selecciona el tipo de documento",
    documentTypeHint: "DNI, carné de extranjería, RUC o pasaporte",
    identificationNumber: "Número de documento",
    dni: "DNI",
    dniDescription: "Documento nacional de identidad (8 dígitos)",
    dniHint: "Ingresa 8 dígitos",
    ce: "CE",
    ceDescription: "Carné de extranjería (9 dígitos)",
    ceHint: "Ingresa 9 dígitos",
    passport: "Pasaporte",
    passportDescription: "Pasaporte (letras y números)",
    passportHint: "Ingresa el número de pasaporte",
  },
  imageUpload: {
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
    maxSize: "{size} MB",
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
  },
  imageViewer: {
    title: "Vista previa de {name}",
    counter: "{current} de {total}",
    close: "Cerrar",
    download: "Descargar",
    openInNewTab: "Abrir en una pestaña nueva",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    reset: "Restablecer zoom",
    previous: "Imagen anterior",
    next: "Imagen siguiente",
    loading: "Cargando imagen…",
    loadFailed: "No se pudo cargar la imagen.",
    hintTouch:
      "Pellizca o haz doble toque para hacer zoom. Arrastra para moverte.",
    hintMouse:
      "Usa la rueda del mouse, doble clic o los botones para hacer zoom. Arrastra para moverte.",
  },
  menu: {
    label: "Más opciones",
  },
  modal: {
    close: "Cerrar",
  },
  moneyInput: {
    amountPEN: "Monto en soles",
    amountUSD: "Monto en dólares",
    outOfRange: "El valor debe estar entre {min} y {max}.",
    belowMin: "El mínimo es {min}.",
    aboveMax: "El máximo es {max}.",
    adjusted: "{typed} está fuera del límite: se cambió a {value}.",
  },
  monthNavigator: {
    period: "Periodo",
    previous: "Mes anterior",
    next: "Mes siguiente",
    today: "Hoy",
  },
  numericPicker: {
    increment: "Aumentar",
    decrement: "Disminuir",
  },
  numericUpPicker: {
    increase: "Aumentar",
    decrease: "Disminuir",
    clear: "Limpiar",
    outOfRange: "El valor debe estar entre {min} y {max}.",
    belowMin: "El mínimo es {min}.",
    aboveMax: "El máximo es {max}.",
    adjusted: "{typed} está fuera del límite: se cambió a {value}.",
  },
  overlayLoader: {
    loading: "Cargando",
  },
  pageHeader: {
    breadcrumbs: "Ruta de navegación",
    back: "Volver",
  },
  pagination: {
    label: "Paginación",
    first: "Ir a la primera página",
    last: "Ir a la última página",
    next: "Página siguiente",
    previous: "Página anterior",
    page: "Página {page}",
    summaryRange: "Mostrando {from}–{to} de {total}",
    summaryTotal: "{total} en total",
    mobilePage: "{page} / {count}",
  },
  phoneInput: {
    label: "Teléfono",
    country: "País",
    invalid: "Número no válido para {country}: deben ser {digits} dígitos",
    digitsHint: "{digits} dígitos",
  },
  pinInput: {
    box: "Carácter {index} de {total}",
  },
  radioGroup: {
    selected: "Seleccionado:",
    none: "Ninguno",
  },
  sidebar: {
    collapse: "Contraer menú",
    expand: "Expandir menú",
    close: "Cerrar menú",
    navigation: "Navegación principal",
    signOut: "Cerrar sesión",
    profile: "Ver mi perfil",
    account: "Mi cuenta",
    theme: "Tema",
    themeLight: "Claro",
    themeDark: "Oscuro",
    themeSystem: "Auto",
    highContrast: "Alto contraste",
  },
  stepper: {
    label: "Progreso",
  },
  tabs: {
    label: "Pestañas",
  },
  textInput: {
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
    passwordRulesTitle: "La contraseña debe tener:",
    ruleMet: "cumplido",
    ruleUnmet: "pendiente",
  },
  timeInput: {
    placeholder: "HH:MM",
  },
  timeline: {
    empty: "Sin eventos todavía.",
  },
  toast: {
    close: "Cerrar notificación",
  },
  treeView: {
    expand: "Abrir {label}",
    collapse: "Cerrar {label}",
  },
  turnstile: {
    error:
      "No se pudo cargar la verificación anti-robots. Revisa tu conexión o desactiva bloqueadores y recarga la página.",
  },
  userCard: {
    menu: "Más acciones para {name}",
  },
};

/** Todos los textos de la librería, por componente. */
export type UiMessages = typeof es;

/** Nombre de una sección del diccionario (un componente). */
export type UiMessageSection = keyof UiMessages;
