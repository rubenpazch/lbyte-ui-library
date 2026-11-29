---
"@rubenpazch/image-viewer": minor
"@rubenpazch/phone-input": minor
"@rubenpazch/ui": minor
---

Dos componentes nuevos, traídos de optica:

- **ImageViewer** (presentación): visor de imágenes a pantalla completa con zoom por botones,
  rueda, pellizco y doble clic/toque; arrastre cuando está ampliada; paso entre imágenes con
  flechas, teclado o deslizando. Escape cierra sin llegar a lo que está debajo (un Drawer).
  Cada imagen trae su `src`; si aún no está (URL protegida que se resuelve con la sesión), muestra
  "Cargando…", y `status: "error"` o un fallo de carga muestran el aviso. Índice controlado
  (`index` + `onIndexChange`) o no (`initialIndex`). `onDownload` y `onOpenInNewTab` opcionales.
- **PhoneInput** (formularios): país con prefijo (+51 por defecto) y número que se formatea al
  escribir con la máscara del país; valida los dígitos y muestra el número internacional.
  Exporta `PHONE_COUNTRIES`, `formatPhone`, `isValidPhone` y `phoneDigits` para validar en el envío.
