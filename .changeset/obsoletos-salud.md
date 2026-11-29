---
"@rubenpazch/prescription-card": patch
"@rubenpazch/prescription-eye-card": patch
"@rubenpazch/patient-details": patch
"@rubenpazch/patient-search": patch
"@rubenpazch/ui": patch
---

`PrescriptionCard`, `PrescriptionEyeCard`, `PatientDetails` y `PatientSearch` quedan **obsoletos**
(`@deprecated` y aviso en el catálogo). Son componentes de negocio que solo usa optica (criterio 0010):
optica mantiene su propia versión, construida con primitivas de la librería. Siguen funcionando igual;
se quitarán en una versión mayor.
