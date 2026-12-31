import * as React from "react";

export interface EyeCheckIconProps extends React.SVGProps<SVGSVGElement> {
  /** Texto para lectores de pantalla. Sin él, el icono es decorativo (aria-hidden). */
  title?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
  className?: string;
}

const sizeMap = {
  sm: 16,
  md: 24,
  lg: 32,
};

const EyeCheckIcon: React.FC<EyeCheckIconProps> = ({
  title,
  size = "md",
  color = "currentColor",
  className = "",
  ...props
}) => {
  const dimension = typeof size === "string" ? sizeMap[size] || 24 : size;
  return (
    <svg
      role={title || props["aria-label"] ? "img" : undefined}
      aria-hidden={title || props["aria-label"] ? undefined : true}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon icon-tabler icons-tabler-outline icon-tabler-eye-check ${className}`.trim()}
      {...props}
    >
      {title && <title>{title}</title>}
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
      <path d="M11.102 17.957c-3.204 -.307 -5.904 -2.294 -8.102 -5.957c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6a19.5 19.5 0 0 1 -.663 1.032" />
      <path d="M15 19l2 2l4 -4" />
    </svg>
  );
};

EyeCheckIcon.displayName = "EyeCheckIcon";
export default EyeCheckIcon;
