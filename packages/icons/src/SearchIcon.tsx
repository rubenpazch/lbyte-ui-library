import React from "react";

interface SearchIconProps {
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * SearchIcon Component
 *
 * A reusable search/magnifying glass icon component.
 * Commonly used in search inputs and filter actions.
 *
 * @example
 * <SearchIcon size="md" />
 * <SearchIcon size="lg" />
 */
const SearchIcon: React.FC<SearchIconProps> = ({
  title,
  className = "",
  size = "md",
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
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {title && <title>{title}</title>}
      <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
};

export default SearchIcon;
