import React from "react";

interface RefreshIconProps {
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
}

/**
 * RefreshIcon Component
 *
 * A reusable refresh/restore icon component.
 * Commonly used for refresh, reload, or restore actions.
 *
 * @example
 * <RefreshIcon size="md" />
 * <RefreshIcon size="lg" />
 */
const RefreshIcon: React.FC<RefreshIconProps> = ({
  title,
  className = "",
  size = "md",
  color = "currentColor",
}) => {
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
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {title && <title>{title}</title>}
      <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );
};

export default RefreshIcon;
