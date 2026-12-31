import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Drawer from "./Drawer";

// Simple button component for stories
const StoryButton = ({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    style={{
      paddingInline: "var(--lb-space-4)",
      paddingBlock: "var(--lb-space-2)",
      background: "var(--lb-color-primary)",
      color: "var(--lb-color-primary-foreground)",
      borderRadius: "var(--lb-radius-md)",
    }}
    {...props}
  >
    {children}
  </button>
);

const SecondaryButton = ({
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    style={{
      paddingInline: "var(--lb-space-4)",
      paddingBlock: "var(--lb-space-2)",
      background: "var(--lb-color-neutral-200)",
      color: "var(--lb-color-foreground)",
      borderRadius: "var(--lb-radius-md)",
    }}
    {...props}
  >
    {children}
  </button>
);

const meta: Meta<typeof Drawer> = {
  title: "Navegación/Drawer",
  component: Drawer,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# Drawer Component

A flexible and animated drawer component that slides in from any edge of the screen. Perfect for navigation menus, filters, forms, or any content that needs to be displayed in a slide-out panel.

## Features

- 🎨 **Smooth Animations**: Built-in slide and fade animations with 300ms timing
- 📍 **Flexible Positioning**: Slide from left, right, top, or bottom
- 📏 **Multiple Sizes**: Small, medium, large, extra-large, or full-screen options
- ⌨️ **Keyboard Accessible**: Close with Escape key (configurable)
- 🖱️ **Overlay Control**: Optional backdrop with customizable click behavior
- 🎯 **Focus Management**: Proper focus trapping and accessibility attributes

## Installation

\`\`\`bash
pnpm add @rubenpazch/drawer
\`\`\`

## Basic Usage

\`\`\`tsx
import { Drawer } from '@rubenpazch/drawer';
import { useState } from 'react';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Open Drawer
      </button>

      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="My Drawer"
      >
        <div>Your content here</div>
      </Drawer>
    </>
  );
}
\`\`\`

## Common Use Cases

### Navigation Menu (Mobile)
\`\`\`tsx
<Drawer
  isOpen={menuOpen}
  onClose={() => setMenuOpen(false)}
  position="left"
  size="sm"
  title="Menu"
>
  <nav>
    <a href="/home">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</Drawer>
\`\`\`

### Filters Panel
\`\`\`tsx
<Drawer
  isOpen={filtersOpen}
  onClose={() => setFiltersOpen(false)}
  position="right"
  title="Filters"
  footer={
    <div style={{ display: "flex", gap: "var(--lb-space-2)" }}>
      <button onClick={applyFilters}>Apply</button>
      <button onClick={clearFilters}>Clear</button>
    </div>
  }
>
  <FilterForm />
</Drawer>
\`\`\`

### Form Panel
\`\`\`tsx
<Drawer
  isOpen={formOpen}
  onClose={() => setFormOpen(false)}
  position="right"
  size="lg"
  title="Create New Item"
  closeOnOverlayClick={false} // Prevent accidental closes
>
  <YourForm />
</Drawer>
\`\`\`

### Notifications Panel
\`\`\`tsx
<Drawer
  isOpen={notificationsOpen}
  onClose={() => setNotificationsOpen(false)}
  position="right"
  size="md"
  title="Notifications"
>
  <NotificationsList />
</Drawer>
\`\`\`

## Animation Behavior

The drawer uses a two-state animation system:
1. **Opening**: Slides in from the specified edge with a fade-in overlay (300ms)
2. **Closing**: Slides out to the edge with a fade-out overlay (300ms)

The component properly mounts/unmounts from the DOM after animations complete to avoid memory leaks.
        `,
      },
    },
  },
  tags: ["autodocs"],
  args: {
    isOpen: true,
    position: "right",
    size: "md",
    showOverlay: true,
    closeOnOverlayClick: true,
    closeOnEscape: true,
    title: "Drawer Title",
  },
  argTypes: {
    isOpen: {
      control: "boolean",
      description: "Whether the drawer is open",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    onClose: {
      control: false,
      description: "Callback function called when the drawer should close",
      table: {
        type: { summary: "() => void" },
      },
    },
    position: {
      control: "select",
      options: ["left", "right", "top", "bottom"],
      description: "Position from which the drawer slides in",
      table: {
        type: { summary: "'left' | 'right' | 'top' | 'bottom'" },
        defaultValue: { summary: "'right'" },
      },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "full"],
      description: "Size of the drawer",
      table: {
        type: { summary: "'sm' | 'md' | 'lg' | 'xl' | 'full'" },
        defaultValue: { summary: "'md'" },
      },
    },
    title: {
      control: "text",
      description: "Title displayed in the drawer header",
      table: {
        type: { summary: "string" },
      },
    },
    showOverlay: {
      control: "boolean",
      description: "Whether to show the backdrop overlay",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    closeOnOverlayClick: {
      control: "boolean",
      description: "Whether clicking the overlay closes the drawer",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    closeOnEscape: {
      control: "boolean",
      description: "Whether pressing Escape closes the drawer",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    footer: {
      control: false,
      description: "Optional footer content (usually buttons)",
      table: {
        type: { summary: "React.ReactNode" },
      },
    },
    children: {
      control: false,
      description: "Content to display inside the drawer",
      table: {
        type: { summary: "React.ReactNode" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

/**
 * ## Default Drawer
 *
 * This is the basic drawer with default settings. Use the controls below to:
 * - Toggle the drawer open/close
 * - Change position (left, right, top, bottom)
 * - Adjust size (sm, md, lg, xl, full)
 * - Configure overlay and close behaviors
 */
export const Default: Story = {
  args: {
    children: (
      <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
        <p style={{ color: "var(--lb-color-foreground)" }}>
          This is the drawer content. You can put any content here.
        </p>
        <p style={{ color: "var(--lb-color-foreground)" }}>
          Use the controls below to change the drawer properties.
        </p>
      </div>
    ),
  },
};

/**
 * ## Interactive Example
 *
 * This example demonstrates how to control the drawer with a button, which is the most common use case.
 * The drawer is closed by default and can be opened by clicking the button.
 */
export const Interactive: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>Open Drawer</StoryButton>
        <Drawer {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              This is the drawer content. You can put any content here.
            </p>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              Click the close button, press Escape, or click the overlay to
              close.
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
  args: {
    title: "Interactive Drawer",
  },
};

/**
 * Acciones en la cabecera: un formulario largo guarda sin bajar hasta el final.
 */
export const HeaderActions: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>Editar</StoryButton>
        <Drawer
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          headerActions={
            <>
              <StoryButton onClick={() => setIsOpen(false)}>
                Descartar
              </StoryButton>
              <StoryButton onClick={() => setIsOpen(false)}>
                Guardar
              </StoryButton>
            </>
          }
        >
          <p>Formulario largo…</p>
        </Drawer>
      </div>
    );
  },
  args: { title: "Editar · QUISPE, ANA", position: "bottom", size: "lg" },
};

/**
 * Right Drawer (Default)
 * Most common position for drawers
 */
export const RightDrawer: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Right Drawer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Right Drawer"
          position="right"
        >
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            <h3
              style={{
                fontWeight: "var(--lb-font-weight-semibold)",
                color: "var(--lb-color-foreground)",
              }}
            >
              Right Side Panel
            </h3>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              This drawer slides in from the right side.
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * Left Drawer
 * Alternative position sliding from left
 */
export const LeftDrawer: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Left Drawer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Left Drawer"
          position="left"
        >
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            <h3
              style={{
                fontWeight: "var(--lb-font-weight-semibold)",
                color: "var(--lb-color-foreground)",
              }}
            >
              Left Side Panel
            </h3>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              This drawer slides in from the left side.
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * Top Drawer
 * Slides from top of screen
 */
export const TopDrawer: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Top Drawer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Top Drawer"
          position="top"
        >
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            <h3
              style={{
                fontWeight: "var(--lb-font-weight-semibold)",
                color: "var(--lb-color-foreground)",
              }}
            >
              Top Panel
            </h3>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              This drawer slides in from the top.
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * Bottom Drawer
 * Slides from bottom of screen
 */
export const BottomDrawer: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Bottom Drawer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Bottom Drawer"
          position="bottom"
        >
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            <h3
              style={{
                fontWeight: "var(--lb-font-weight-semibold)",
                color: "var(--lb-color-foreground)",
              }}
            >
              Bottom Panel
            </h3>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              This drawer slides in from the bottom.
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * Small Drawer
 * Compact size for minimal content
 */
export const SmallSize: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Small Drawer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Small Drawer"
          size="sm"
        >
          <p style={{ color: "var(--lb-color-foreground)" }}>
            Small drawer (256px wide)
          </p>
        </Drawer>
      </div>
    );
  },
};

/**
 * Large Drawer
 * More space for complex content
 */
export const LargeSize: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Large Drawer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Large Drawer"
          size="lg"
        >
          <p style={{ color: "var(--lb-color-foreground)" }}>
            Large drawer (384px wide)
          </p>
        </Drawer>
      </div>
    );
  },
};

/**
 * With Footer
 * Includes action buttons in footer
 */
export const WithFooter: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>
          Open Drawer with Footer
        </StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Drawer with Footer"
          footer={
            <div
              style={{
                display: "flex",
                gap: "var(--lb-space-3)",
                justifyContent: "flex-end",
              }}
            >
              <SecondaryButton onClick={() => setIsOpen(false)}>
                Cancel
              </SecondaryButton>
              <StoryButton onClick={() => setIsOpen(false)}>Apply</StoryButton>
            </div>
          }
        >
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            <p style={{ color: "var(--lb-color-foreground)" }}>
              Content with footer actions
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * Filter Drawer
 * Example use case for filtering data
 */
export const FilterDrawer: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState("");
    const [dateRange, setDateRange] = useState("");

    const handleApply = () => {
      console.log("Filters applied:", { status, dateRange });
      setIsOpen(false);
    };

    const handleReset = () => {
      setStatus("");
      setDateRange("");
    };

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>Open Filters</StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Filter Prescriptions"
          footer={
            <div
              style={{
                display: "flex",
                gap: "var(--lb-space-3)",
                justifyContent: "flex-end",
              }}
            >
              <SecondaryButton onClick={handleReset}>Reset</SecondaryButton>
              <StoryButton onClick={handleApply}>Apply Filters</StoryButton>
            </div>
          }
        >
          <div style={{ display: "grid", gap: "var(--lb-space-6)" }}>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "var(--lb-font-size-sm)",
                  fontWeight: "var(--lb-font-weight-medium)",
                  color: "var(--lb-color-foreground)",
                  marginBottom: "var(--lb-space-2)",
                }}
              >
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                style={{
                  width: "100%",
                  paddingInline: "var(--lb-space-3)",
                  paddingBlock: "var(--lb-space-2)",
                  border: "1px solid var(--lb-color-border)",
                  borderRadius: "var(--lb-radius-md)",
                }}
              >
                <option value="">All Statuses</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="delivery_pending">Delivery Pending</option>
              </select>
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "var(--lb-font-size-sm)",
                  fontWeight: "var(--lb-font-weight-medium)",
                  color: "var(--lb-color-foreground)",
                  marginBottom: "var(--lb-space-2)",
                }}
              >
                Date Range
              </label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                style={{
                  width: "100%",
                  paddingInline: "var(--lb-space-3)",
                  paddingBlock: "var(--lb-space-2)",
                  border: "1px solid var(--lb-color-border)",
                  borderRadius: "var(--lb-radius-md)",
                }}
              >
                <option value="">All Dates</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * No Overlay
 * Drawer without background overlay
 */
export const NoOverlay: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>Open Drawer</StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="No Overlay"
          showOverlay={false}
        >
          <p style={{ color: "var(--lb-color-foreground)" }}>
            This drawer has no overlay backdrop.
          </p>
        </Drawer>
      </div>
    );
  },
};

/**
 * Scrollable Content
 * Drawer with long scrollable content
 */
export const ScrollableContent: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>Open Drawer</StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Scrollable Content"
        >
          <div style={{ display: "grid", gap: "var(--lb-space-4)" }}>
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                style={{
                  padding: "var(--lb-space-4)",
                  background: "var(--lb-color-muted)",
                  borderRadius: "var(--lb-radius-md)",
                }}
              >
                <h4
                  style={{
                    fontWeight: "var(--lb-font-weight-semibold)",
                    color: "var(--lb-color-foreground)",
                  }}
                >
                  Item {i + 1}
                </h4>
                <p
                  style={{
                    color: "var(--lb-color-muted-foreground)",
                    marginTop: "var(--lb-space-1)",
                  }}
                >
                  This is some content that will make the drawer scrollable.
                </p>
              </div>
            ))}
          </div>
        </Drawer>
      </div>
    );
  },
};

/**
 * Conserva el contenido al cerrar (filtros, formularios a medio llenar):
 * escribe algo, ciérralo y ábrelo de nuevo.
 */
export const KeepMounted: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ padding: "var(--lb-space-8)" }}>
        <StoryButton onClick={() => setIsOpen(true)}>Abrir filtros</StoryButton>
        <Drawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Filtros"
          keepMounted
        >
          <label>
            Apellido <input defaultValue="" />
          </label>
        </Drawer>
      </div>
    );
  },
};
