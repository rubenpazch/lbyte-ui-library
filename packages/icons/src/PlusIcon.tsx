interface PlusIconProps {
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * PlusIcon Component
 *
 * A reusable plus/add icon component.
 * Commonly used for actions like creating new items or adding records.
 *
 * @example
 * <PlusIcon size="md" />
 * <PlusIcon size="lg" />
 */
export default function PlusIcon({
  title,
  className = "",
  size = "md",
}: PlusIconProps) {
  // Tamaño en px como atributo SVG: cualquier clase CSS lo sobrescribe.
  const sizePx: Record<string, number> = { sm: 16, md: 20, lg: 24 };

  return (
    <svg
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      width={sizePx[size]}
      height={sizePx[size]}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {title && <title>{title}</title>}
      <path d="M12 4v16m8-8H4" />
    </svg>
  );
}
