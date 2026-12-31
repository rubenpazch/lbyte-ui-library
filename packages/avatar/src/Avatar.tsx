import React, { useState, ImgHTMLAttributes } from "react";
import styles from "./Avatar.module.css";

export type AvatarVariant = "circular" | "rounded" | "square";
export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AvatarProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Image source URL */
  src?: string;
  /** Atributo `srcset` de la imagen, para pantallas distintas. */
  srcSet?: string;
  /** Texto alternativo de la imagen. */
  alt?: string;
  /** Texto, icono o contenido que se ve si no hay imagen. */
  children?: React.ReactNode;
  /** Forma del avatar. */
  variant?: AvatarVariant;
  /** Tamaño del avatar. */
  size?: AvatarSize;
  /** Atributo `sizes` de la imagen (qué ancho ocupa en cada pantalla). */
  sizes?: string;
  /** Image loading strategy */
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  /** Se llama si la imagen no carga. */
  onError?: React.ReactEventHandler<HTMLImageElement>;
  /** Se llama cuando la imagen termina de cargar. */
  onLoad?: React.ReactEventHandler<HTMLImageElement>;
  /** Elemento o componente raíz, en vez de `div`. */
  component?: React.ElementType;
}

const classNames = (...classes: Array<string | undefined | false>) =>
  classes.filter(Boolean).join(" ");

const sizeClassMap: Record<AvatarSize, string> = {
  xs: styles.sizeXs,
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
  xl: styles.sizeXl,
};

const variantClassMap: Record<AvatarVariant, string> = {
  circular: styles.variantCircular,
  rounded: styles.variantRounded,
  square: styles.variantSquare,
};

/**
 * Extracts initials from a name string
 */
function getInitials(name: string): string {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

/**
 * Generates a consistent color based on string hash
 */
function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Todos contrastan al menos 5:1 con el texto blanco.
  const colors = [
    "#b91c1c",
    "#be185d",
    "#7b1fa2",
    "#5e35b1",
    "#3949ab",
    "#1565c0",
    "#01579b",
    "#00606b",
    "#00695c",
    "#2e6b31",
    "#48691c",
    "#9a4a00",
    "#b23a0e",
    "#6d4c41",
    "#455a64",
  ];

  return colors[Math.abs(hash) % colors.length];
}

/**
 * Foto o iniciales de una persona. Si no hay `src` o la imagen falla, muestra `children`,
 * luego las iniciales de `alt` y, al final, un icono genérico.
 */
const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      srcSet,
      alt = "",
      children,
      variant = "circular",
      size = "md",
      sizes,
      loading,
      onError,
      onLoad,
      className,
      component: Component = "div",
      style,
      ...props
    },
    ref,
  ) => {
    const [hasImageError, setHasImageError] = useState(false);

    const handleImageError = (
      event: React.SyntheticEvent<HTMLImageElement>,
    ) => {
      setHasImageError(true);
      onError?.(event);
    };

    const handleImageLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
      onLoad?.(event);
    };

    // Determine what to display
    const hasValidImage = src && !hasImageError;
    const shouldShowImage = hasValidImage;

    // Fallback hierarchy: children -> first letter of alt -> generic icon
    let fallbackContent = children;
    if (!fallbackContent && alt) {
      fallbackContent = getInitials(alt);
    }
    if (!fallbackContent) {
      fallbackContent = (
        <svg
          className={styles.fallbackIcon}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      );
    }

    // Generate color for letter avatars
    const isLetterAvatar =
      !hasValidImage && typeof fallbackContent === "string";
    const letterColor = isLetterAvatar && alt ? stringToColor(alt) : undefined;

    const classes = classNames(
      styles.root,
      sizeClassMap[size],
      variantClassMap[variant],
      isLetterAvatar ? styles.colorful : undefined,
      className,
    );

    const combinedStyle = {
      ...style,
      ...(letterColor
        ? { backgroundColor: letterColor, color: "#ffffff" }
        : {}),
    };

    return (
      <Component ref={ref} className={classes} style={combinedStyle} {...props}>
        {shouldShowImage ? (
          <img
            src={src}
            srcSet={srcSet}
            alt={alt}
            sizes={sizes}
            loading={loading}
            onError={handleImageError}
            onLoad={handleImageLoad}
            className={styles.img}
          />
        ) : (
          fallbackContent
        )}
      </Component>
    );
  },
);

Avatar.displayName = "Avatar";

export default Avatar;
