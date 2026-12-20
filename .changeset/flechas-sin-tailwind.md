---
"@rubenpazch/icons": patch
"@rubenpazch/pagination": patch
"@rubenpazch/image-viewer": patch
"@rubenpazch/patient-details": patch
"@rubenpazch/ui": patch
---

`ChevronIcon` gira dentro del propio SVG y ya no depende de clases de Tailwind. En las apps que no generaban `rotate-90`, `-rotate-90` y `rotate-180`, todas las flechas con `direction` quedaban hacia abajo: anterior/siguiente de Pagination, las de ImageViewer y «Más información» de PatientDetails. En Pagination, además, las flechas son de línea: su CSS ya no las rellena.
