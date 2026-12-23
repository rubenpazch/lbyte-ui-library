import React from "react";

export interface SkylineIconProps extends Omit<
  React.SVGProps<SVGSVGElement>,
  "ref"
> {
  /** sm 16px · md 20px · lg 24px. */
  size?: "sm" | "md" | "lg";
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
}

const PX = { sm: 16, md: 20, lg: 24 } as const;

/** Catálogo de ciudades o destinos. */
export default function SkylineIcon({
  size = "md",
  title,
  ...props
}: SkylineIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={PX[size]}
      height={PX[size]}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...props}
    >
      {title && <title>{title}</title>}
      <path d="M2 21h20" />
      <path d="M4 21V11h5" />
      <path d="M9 21V4h6v17" />
      <path d="M15 13h5v8" />
      <path d="M12 8h.01" />
      <path d="M12 12h.01" />
      <path d="M12 16h.01" />
    </svg>
  );
}
