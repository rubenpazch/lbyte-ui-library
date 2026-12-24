import SegmentedControl from "@rubenpazch/segmented-control";
import { useUiMessages, type UiMessages } from "@rubenpazch/shared";

/** `comfortable` (filas holgadas) o `compact` (una línea por fila). */
export type Density = "comfortable" | "compact";

export interface DensityToggleProps {
  /** Densidad elegida: comfortable (filas holgadas) o compact (una línea por fila). */
  value: Density;
  /** Recibe la densidad elegida. */
  onChange: (value: Density) => void;
  /** sm (por defecto, junto a filtros y tablas) o md. */
  size?: "sm" | "md";
  /** Clase extra. */
  className?: string;
  /**
   * Textos de la interfaz. Por defecto, los del idioma activo (`UiLocaleProvider`);
   * también se cambian para toda la app con su prop `messages`.
   */
  labels?: Partial<UiMessages["densityToggle"]>;
}

/** Filas altas con aire entre ellas. */
function ComfortableIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <rect x="2" y="2.5" width="12" height="4" rx="1" />
      <rect x="2" y="9.5" width="12" height="4" rx="1" />
    </svg>
  );
}

/** Muchas filas finas. */
function CompactIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M2 3h12M2 6.33h12M2 9.67h12M2 13h12" />
    </svg>
  );
}

/**
 * Elige la densidad de una tabla o lista: cómoda o compacta. Dos botones unidos con icono y
 * texto; la opción activa queda resaltada (radiogroup, flechas del teclado).
 */
export default function DensityToggle({
  value,
  onChange,
  size = "sm",
  className,
  labels,
}: DensityToggleProps) {
  const text = useUiMessages("densityToggle", labels);
  return (
    <SegmentedControl<Density>
      aria-label={text.label}
      size={size}
      value={value}
      onChange={onChange}
      className={className}
      options={[
        {
          value: "comfortable",
          label: text.comfortable,
          icon: <ComfortableIcon />,
        },
        { value: "compact", label: text.compact, icon: <CompactIcon /> },
      ]}
    />
  );
}
