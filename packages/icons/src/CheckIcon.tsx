interface CheckIconProps {
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * CheckIcon Component
 *
 * A reusable checkmark/check circle icon component.
 * Commonly used for success states, task completion, and list items.
 *
 * @example
 * <CheckIcon size="md" />
 * <CheckIcon className="w-5 h-5 text-green-600" />
 */
export default function CheckIcon({
  title,
  className = "",
  size = "md",
}: CheckIconProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };
  // Tamaño en px como atributo SVG: funciona sin Tailwind y cualquier clase CSS lo sobrescribe.
  const sizePx: Record<string, number> = { sm: 16, md: 20, lg: 24 };

  const defaultClasses = `${sizeClasses[size]} ${className}`;

  return (
    <svg
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      width={sizePx[size]}
      height={sizePx[size]}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className={defaultClasses}
    >
      {title && <title>{title}</title>}
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}
