import React from "react";

interface SpinnerIconProps {
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
}

const SpinnerIcon: React.FC<SpinnerIconProps> = ({
  title,
  className = "",
  size = "md",
  color = "currentColor",
}) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };
  // Tamaño en px como atributo SVG: funciona sin Tailwind y cualquier clase CSS lo sobrescribe.
  const sizePx: Record<string, number> = { sm: 16, md: 20, lg: 24 };

  return (
    <svg
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      width={sizePx[size]}
      height={sizePx[size]}
      className={`${sizeClasses[size]} ${className}`.trim()}
      fill="none"
      stroke={color}
      viewBox="0 0 24 24"
    >
      {title && <title>{title}</title>}
      {/* Turns by itself (SVG animation): needs no CSS from the app, Tailwind or not. */}
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 12 12"
          to="360 12 12"
          dur="1s"
          repeatCount="indefinite"
        />
        <circle
          opacity={0.25}
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          opacity={0.75}
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </g>
    </svg>
  );
};

export default SpinnerIcon;
