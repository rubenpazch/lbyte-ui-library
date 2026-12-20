import React from "react";

interface ChevronIconProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
  direction?: "up" | "down" | "left" | "right";
}

const ChevronIcon: React.FC<ChevronIconProps> = ({
  className = "",
  size = "md",
  color = "currentColor",
  direction = "down",
}) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };
  // Tamaño en px como atributo SVG: funciona sin Tailwind y cualquier clase CSS lo sobrescribe.
  const sizePx: Record<string, number> = { sm: 16, md: 20, lg: 24 };

  // El giro va en el propio trazo: con clases de Tailwind (rotate-90…) solo giraba en las apps
  // que las generan; en las demás la flecha quedaba siempre hacia abajo.
  const rotation = {
    up: "rotate(180 12 12)",
    down: undefined,
    left: "rotate(90 12 12)",
    right: "rotate(-90 12 12)",
  }[direction];

  return (
    <svg
      width={sizePx[size]}
      height={sizePx[size]}
      className={`${sizeClasses[size]} ${className}`}
      fill="none"
      stroke={color}
      viewBox="0 0 24 24"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" transform={rotation} />
    </svg>
  );
};

export default ChevronIcon;
