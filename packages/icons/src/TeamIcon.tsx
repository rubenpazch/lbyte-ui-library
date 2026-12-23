import React from "react";

export interface TeamIconProps extends Omit<
  React.SVGProps<SVGSVGElement>,
  "ref"
> {
  /** sm 16px · md 20px · lg 24px. */
  size?: "sm" | "md" | "lg";
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
}

const PX = { sm: 16, md: 20, lg: 24 } as const;

/** Personal o equipo de trabajo. */
export default function TeamIcon({
  size = "md",
  title,
  ...props
}: TeamIconProps) {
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
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 20v-1a5.5 5.5 0 0 1 11 0v1" />
      <circle cx="4.5" cy="10" r="2" />
      <circle cx="19.5" cy="10" r="2" />
      <path d="M1.5 18v-.5a3 3 0 0 1 2.5-3" />
      <path d="M22.5 18v-.5a3 3 0 0 0-2.5-3" />
    </svg>
  );
}
