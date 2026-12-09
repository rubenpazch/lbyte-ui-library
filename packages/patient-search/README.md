# PatientSearch

Generated component package.

<!-- catalogo:inicio (generado por pnpm catalogo, no editar) -->

OBSOLETO. Buscador de pacientes con resultados y selección.

- **Usar cuando:** Elegir un paciente existente en apps clínicas u ópticas.
- **Evitar cuando:** Siempre en apps nuevas: está obsoleto. Arma la vista con Card, DescriptionList, Badge y Menu. Buscar otro tipo de registros: usa Autocomplete.

Se recomienda instalar el paquete completo `@rubenpazch/ui` (incluye este). Por separado:

```bash
npm install @rubenpazch/patient-search
```

## PatientSearch

Obsoleto: buscador de pacientes de óptica. En apps nuevas usa Autocomplete con `onSearch`.

| Prop                 | Tipo                                                                                                             | Req. | Por defecto | Descripción |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- | ---- | ----------- | ----------- |
| `labels`             | `PatientSearchLabels`                                                                                            | sí   |             |             |
| `onSelectPatient`    | `(patient: PatientSearchPatient) => void`                                                                        | sí   |             |             |
| `initialSearchTerm`  | `string`                                                                                                         |      | ``          |             |
| `onCreateNewPatient` | `(searchTerm: string) => void`                                                                                   |      |             |             |
| `onSearchPatients`   | `(searchTerm: string) => Promise<{ patients?: PatientSearchPatient[] \| undefined; } \| PatientSearchPatient[]>` |      |             |             |
| `size`               | `"sm" \| "md" \| "lg"`                                                                                           |      | `md`        |             |

<!-- catalogo:fin -->
