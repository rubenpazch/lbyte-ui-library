import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import LoadingSpinner from "./LoadingSpinner";

const meta: Meta<typeof LoadingSpinner> = {
  title: "Retroalimentación/LoadingSpinner",
  component: LoadingSpinner,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    message: {
      control: "text",
      description: "Optional message to display below the spinner",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the spinner",
    },
    variant: {
      control: "select",
      options: ["spinner", "dots", "pulse", "ring"],
      description: "Visual style of the loading indicator",
    },
    inline: {
      control: "boolean",
      description: "If true, removes centering for inline use",
    },
    color: {
      control: "select",
      options: ["blue", "gray", "white"],
      description: "Color scheme",
    },
  },
};

export default meta;
type Story = StoryObj<typeof LoadingSpinner>;

// Spinner Variant (default)
export const SpinnerSmall: Story = {
  args: {
    size: "sm",
    variant: "spinner",
    message: "Cargando...",
  },
};

export const SpinnerMedium: Story = {
  args: {
    size: "md",
    variant: "spinner",
    message: "Cargando información",
  },
};

export const SpinnerLarge: Story = {
  args: {
    size: "lg",
    variant: "spinner",
    message: "Procesando datos",
  },
};

// Dots Variant
export const DotsSmall: Story = {
  args: {
    size: "sm",
    variant: "dots",
    message: "Cargando...",
  },
};

export const DotsMedium: Story = {
  args: {
    size: "md",
    variant: "dots",
    message: "Cargando información",
  },
};

export const DotsLarge: Story = {
  args: {
    size: "lg",
    variant: "dots",
    message: "Procesando datos",
  },
};

// Pulse Variant
export const PulseSmall: Story = {
  args: {
    size: "sm",
    variant: "pulse",
    message: "Cargando...",
  },
};

export const PulseMedium: Story = {
  args: {
    size: "md",
    variant: "pulse",
    message: "Cargando información",
  },
};

export const PulseLarge: Story = {
  args: {
    size: "lg",
    variant: "pulse",
    message: "Procesando datos",
  },
};

// Ring Variant
export const RingSmall: Story = {
  args: {
    size: "sm",
    variant: "ring",
    message: "Cargando...",
  },
};

export const RingMedium: Story = {
  args: {
    size: "md",
    variant: "ring",
    message: "Cargando información",
  },
};

export const RingLarge: Story = {
  args: {
    size: "lg",
    variant: "ring",
    message: "Procesando datos",
  },
};

// Color Variations
export const ColorBlue: Story = {
  args: {
    size: "md",
    variant: "spinner",
    color: "blue",
    message: "Blue spinner",
  },
};

export const ColorGray: Story = {
  args: {
    size: "md",
    variant: "spinner",
    color: "gray",
    message: "Gray spinner",
  },
};

export const ColorWhite: Story = {
  render: () => (
    <div
      data-theme="dark"
      style={{
        background: "var(--lb-color-background)",
        padding: "var(--lb-space-8)",
        borderRadius: "var(--lb-radius-sm)",
      }}
    >
      <LoadingSpinner
        size="md"
        variant="spinner"
        color="white"
        message="White spinner"
      />
    </div>
  ),
};

// Inline Usage
export const InlineInButton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "var(--lb-space-4)" }}>
      <button
        style={{
          paddingInline: "var(--lb-space-4)",
          paddingBlock: "var(--lb-space-2)",
          background: "var(--lb-color-primary)",
          color: "var(--lb-color-primary-foreground)",
          borderRadius: "var(--lb-radius-sm)",
          display: "flex",
          alignItems: "center",
          gap: "var(--lb-space-2)",
        }}
      >
        <LoadingSpinner size="sm" variant="dots" inline color="white" />
        Loading...
      </button>
      <button
        style={{
          paddingInline: "var(--lb-space-4)",
          paddingBlock: "var(--lb-space-2)",
          background: "var(--lb-color-primary)",
          color: "var(--lb-color-primary-foreground)",
          borderRadius: "var(--lb-radius-sm)",
          display: "flex",
          alignItems: "center",
          gap: "var(--lb-space-2)",
        }}
      >
        <LoadingSpinner size="sm" variant="spinner" inline color="white" />
        Processing
      </button>
    </div>
  ),
};

export const InlineInInput: Story = {
  render: () => (
    <div style={{ width: 256 }}>
      <div style={{ position: "relative" }}>
        <input
          type="text"
          placeholder="Search..."
          style={{
            width: "100%",
            paddingInline: "var(--lb-space-4)",
            paddingBlock: "var(--lb-space-2)",
            border: "1px solid var(--lb-color-border)",
            borderRadius: "var(--lb-radius-sm)",
            paddingRight: 40,
          }}
        />
        <div
          style={{
            position: "absolute",
            insetBlock: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            paddingRight: "var(--lb-space-3)",
          }}
        >
          <LoadingSpinner size="sm" variant="dots" inline />
        </div>
      </div>
    </div>
  ),
};

// All Variants Comparison
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--lb-space-8)" }}>
      <div>
        <h3
          style={{
            fontSize: "var(--lb-font-size-lg)",
            fontWeight: "var(--lb-font-weight-semibold)",
            marginBottom: "var(--lb-space-4)",
          }}
        >
          Spinner
        </h3>
        <div
          style={{
            display: "flex",
            gap: "var(--lb-space-8)",
            alignItems: "center",
          }}
        >
          <LoadingSpinner size="sm" variant="spinner" />
          <LoadingSpinner size="md" variant="spinner" />
          <LoadingSpinner size="lg" variant="spinner" />
        </div>
      </div>
      <div>
        <h3
          style={{
            fontSize: "var(--lb-font-size-lg)",
            fontWeight: "var(--lb-font-weight-semibold)",
            marginBottom: "var(--lb-space-4)",
          }}
        >
          Dots
        </h3>
        <div
          style={{
            display: "flex",
            gap: "var(--lb-space-8)",
            alignItems: "center",
          }}
        >
          <LoadingSpinner size="sm" variant="dots" />
          <LoadingSpinner size="md" variant="dots" />
          <LoadingSpinner size="lg" variant="dots" />
        </div>
      </div>
      <div>
        <h3
          style={{
            fontSize: "var(--lb-font-size-lg)",
            fontWeight: "var(--lb-font-weight-semibold)",
            marginBottom: "var(--lb-space-4)",
          }}
        >
          Pulse
        </h3>
        <div
          style={{
            display: "flex",
            gap: "var(--lb-space-8)",
            alignItems: "center",
          }}
        >
          <LoadingSpinner size="sm" variant="pulse" />
          <LoadingSpinner size="md" variant="pulse" />
          <LoadingSpinner size="lg" variant="pulse" />
        </div>
      </div>
      <div>
        <h3
          style={{
            fontSize: "var(--lb-font-size-lg)",
            fontWeight: "var(--lb-font-weight-semibold)",
            marginBottom: "var(--lb-space-4)",
          }}
        >
          Ring
        </h3>
        <div
          style={{
            display: "flex",
            gap: "var(--lb-space-8)",
            alignItems: "center",
          }}
        >
          <LoadingSpinner size="sm" variant="ring" />
          <LoadingSpinner size="md" variant="ring" />
          <LoadingSpinner size="lg" variant="ring" />
        </div>
      </div>
    </div>
  ),
};

export const WithoutMessage: Story = {
  args: {
    size: "md",
    variant: "spinner",
  },
};

export const FullPage: Story = {
  render: () => (
    <div style={{ height: "100vh" }}>
      <LoadingSpinner
        size="md"
        variant="spinner"
        message="Cargando prescripción"
        className="ejemplo-alto-completo"
      />
    </div>
  ),
  parameters: {
    layout: "fullscreen",
  },
};
