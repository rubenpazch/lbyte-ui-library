import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import NumericPicker, { type NumericPickerProps } from "./NumericPicker";

const meta: Meta<NumericPickerProps> = {
  title: "Formularios/NumericPicker",
  component: NumericPicker as any,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default currency picker with Peruvian Soles
 */
export const Default: Story = {
  args: {
    value: "0",
    onChange: () => {},
    currency: "S/.",
    placeholder: "0.00",
  },
};

/**
 * With label
 */
export const WithLabel: Story = {
  args: {
    label: "Price",
    value: "100.00",
    onChange: () => {},
    currency: "S/.",
  },
};

/**
 * Required field
 */
export const Required: Story = {
  args: {
    label: "Total Cost",
    value: "250.50",
    onChange: () => {},
    required: true,
    currency: "S/.",
  },
};

/**
 * Disabled state
 */
export const Disabled: Story = {
  args: {
    label: "Disabled Amount",
    value: "150.00",
    onChange: () => {},
    disabled: true,
    currency: "S/.",
  },
};

/**
 * With custom range
 */
export const WithRange: Story = {
  args: {
    label: "Budget Amount",
    value: "500",
    onChange: () => {},
    min: 0,
    max: 10000,
    step: 100,
    currency: "S/.",
  },
};

/**
 * Dollar currency
 */
export const DollarCurrency: Story = {
  args: {
    label: "USD Amount",
    value: "99.99",
    onChange: () => {},
    currency: "$",
    step: 0.5,
  },
};

/**
 * Euro currency
 */
export const EuroCurrency: Story = {
  args: {
    label: "EUR Amount",
    value: "75.50",
    onChange: () => {},
    currency: "€",
  },
};

/**
 * No currency symbol
 */
export const NoCurrency: Story = {
  args: {
    label: "Plain Number",
    value: "42",
    onChange: () => {},
    currency: "",
  },
};

/**
 * Small step increments
 */
export const SmallStep: Story = {
  args: {
    label: "Precise Amount",
    value: "10.50",
    onChange: () => {},
    step: 0.25,
    currency: "S/.",
  },
};

/**
 * Large step increments
 */
export const LargeStep: Story = {
  args: {
    label: "Bulk Amount",
    value: "500",
    onChange: () => {},
    step: 50,
    currency: "S/.",
  },
};

/**
 * Prescription budget - Total cost
 */
export const PrescriptionTotalCost: Story = {
  args: {
    label: "Total Cost",
    value: "350.00",
    onChange: () => {},
    min: 0,
    max: 5000,
    step: 10,
    decimals: 2,
    currency: "S/.",
    required: true,
  },
};

/**
 * Prescription budget - Deposit paid
 */
export const PrescriptionDepositPaid: Story = {
  args: {
    label: "Deposit Paid",
    value: "175.00",
    onChange: () => {},
    min: 0,
    max: 5000,
    step: 10,
    decimals: 2,
    currency: "S/.",
    required: true,
  },
};

/**
 * Interactive currency picker with state
 */
export const Interactive: Story = {
  render: () => {
    const [value, setValue] = useState("250.00");
    const [message, setMessage] = useState("");

    const handleChange = (newValue: string) => {
      setValue(newValue);
      setMessage(`Updated to S/. ${newValue}`);
      setTimeout(() => setMessage(""), 3000);
    };

    return (
      <div
        style={{ display: "grid", gap: "var(--lb-space-4)", maxWidth: "28rem" }}
      >
        <NumericPicker
          label="Amount in Soles"
          value={value}
          onChange={handleChange}
          min={0}
          max={10000}
          step={50}
          currency="S/."
          required={true}
        />
        {message && (
          <div
            style={{
              padding: "var(--lb-space-3)",
              background: "var(--lb-color-emerald-subtle)",
              border: "1px solid var(--lb-color-emerald-border)",
              borderRadius: "var(--lb-radius-sm)",
              color: "var(--lb-color-emerald-strong)",
            }}
          >
            {message}
          </div>
        )}
      </div>
    );
  },
};

/**
 * Budget form with multiple fields
 */
export const BudgetForm: Story = {
  render: () => {
    const [totalCost, setTotalCost] = useState("1000.00");
    const [depositPaid, setDepositPaid] = useState("500.00");

    const balanceDue = (
      parseFloat(totalCost) - parseFloat(depositPaid)
    ).toFixed(2);

    return (
      <div
        style={{
          display: "grid",
          gap: "var(--lb-space-6)",
          maxWidth: "28rem",
          padding: "var(--lb-space-6)",
          background: "var(--lb-color-background)",
          borderRadius: "var(--lb-radius-md)",
          border: "2px solid var(--lb-color-blue-border)",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: "var(--lb-font-size-2xl)",
              fontWeight: "var(--lb-font-weight-bold)",
              marginBottom: "var(--lb-space-4)",
            }}
          >
            Budget
          </h2>
        </div>

        <NumericPicker
          label="Total Cost"
          value={totalCost}
          onChange={setTotalCost}
          min={0}
          max={5000}
          step={10}
          currency="S/."
          required={true}
        />

        <NumericPicker
          label="Deposit Paid"
          value={depositPaid}
          onChange={setDepositPaid}
          min={0}
          max={5000}
          step={10}
          currency="S/."
          required={true}
        />

        <div style={{ position: "relative" }}>
          <label
            style={{
              display: "block",
              fontSize: "var(--lb-font-size-sm)",
              fontWeight: "var(--lb-font-weight-semibold)",
              color: "var(--lb-color-foreground)",
              marginBottom: "var(--lb-space-1)",
            }}
          >
            Balance Due
          </label>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--lb-color-muted-foreground)",
                fontWeight: "var(--lb-font-weight-medium)",
              }}
            >
              S/.
            </span>
            <input
              type="text"
              aria-label="Balance Due"
              value={balanceDue}
              disabled
              style={{
                width: "100%",
                paddingLeft: 48,
                paddingRight: "var(--lb-space-3)",
                paddingBlock: 10,
                border: "2px solid var(--lb-color-border)",
                borderRadius: "var(--lb-radius-md)",
                background: "var(--lb-color-neutral-50)",
                cursor: "not-allowed",
                color: "var(--lb-color-muted-foreground)",
              }}
            />
          </div>
          <p
            style={{
              fontSize: "var(--lb-font-size-xs)",
              color: "var(--lb-color-muted-foreground)",
              marginTop: 6,
            }}
          >
            Auto-calculated
          </p>
        </div>
      </div>
    );
  },
};

/**
 * Minimum value enforcement
 */
export const MinimumValue: Story = {
  args: {
    label: "Amount (Minimum S/. 10)",
    value: "5",
    onChange: () => {},
    min: 10,
    max: 1000,
    currency: "S/.",
  },
};

/**
 * Maximum value enforcement
 */
export const MaximumValue: Story = {
  args: {
    label: "Amount (Maximum S/. 500)",
    value: "600",
    onChange: () => {},
    min: 0,
    max: 500,
    currency: "S/.",
  },
};

/**
 * Different decimal places
 */
export const OneDecimal: Story = {
  args: {
    label: "One Decimal Place",
    value: "99.9",
    onChange: () => {},
    decimals: 1,
    currency: "S/.",
  },
};

/**
 * No decimal places
 */
export const NoDecimals: Story = {
  args: {
    label: "Whole Numbers Only",
    value: "100",
    onChange: () => {},
    decimals: 0,
    currency: "S/.",
  },
};

/**
 * Zero value state
 */
export const ZeroValue: Story = {
  args: {
    label: "Starting Amount",
    value: "0",
    onChange: () => {},
    currency: "S/.",
  },
};

/**
 * Large amounts
 */
export const LargeAmount: Story = {
  args: {
    label: "Large Transaction",
    value: "999999.99",
    onChange: () => {},
    min: 0,
    max: 999999,
    step: 1000,
    currency: "S/.",
  },
};

/**
 * Very small increments
 */
export const PreciseAmount: Story = {
  args: {
    label: "Precise Amount",
    value: "12.55",
    onChange: () => {},
    step: 0.01,
    currency: "S/.",
  },
};

/**
 * Invoice items list
 */
export const InvoiceItems: Story = {
  render: () => {
    const [items, setItems] = useState([
      { id: 1, name: "Frames", price: "250.00" },
      { id: 2, name: "Lenses OD", price: "300.00" },
      { id: 3, name: "Lenses OS", price: "300.00" },
      { id: 4, name: "Coatings", price: "100.00" },
    ]);

    const handlePriceChange = (id: number, newPrice: string) => {
      setItems(
        items.map((item) =>
          item.id === id ? { ...item, price: newPrice } : item,
        ),
      );
    };

    const total = items
      .reduce((sum, item) => sum + parseFloat(item.price || "0"), 0)
      .toFixed(2);

    return (
      <div
        style={{ display: "grid", gap: "var(--lb-space-4)", maxWidth: "42rem" }}
      >
        <h2
          style={{
            fontSize: "var(--lb-font-size-2xl)",
            fontWeight: "var(--lb-font-weight-bold)",
          }}
        >
          Invoice Items
        </h2>

        <div style={{ display: "grid", gap: "var(--lb-space-3)" }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "var(--lb-space-4)",
              }}
            >
              <label
                style={{
                  flex: 1,
                  fontSize: "var(--lb-font-size-sm)",
                  fontWeight: "var(--lb-font-weight-medium)",
                  color: "var(--lb-color-foreground)",
                }}
              >
                {item.name}
              </label>
              <div style={{ width: 160 }}>
                <NumericPicker
                  value={item.price}
                  onChange={(price) => handlePriceChange(item.id, price)}
                  min={0}
                  max={5000}
                  step={50}
                  currency="S/."
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "2px solid var(--lb-color-border)",
            paddingTop: "var(--lb-space-4)",
            marginTop: "var(--lb-space-4)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "var(--lb-font-size-lg)",
              fontWeight: "var(--lb-font-weight-bold)",
            }}
          >
            <span>Total:</span>
            <span style={{ color: "var(--lb-color-success)" }}>
              S/. {total}
            </span>
          </div>
        </div>
      </div>
    );
  },
};

/**
 * Currency comparison
 */
export const CurrencyComparison: Story = {
  render: () => (
    <div
      style={{ display: "grid", gap: "var(--lb-space-6)", maxWidth: "28rem" }}
    >
      <NumericPicker
        label="Peruvian Soles"
        value="350.00"
        onChange={() => {}}
        currency="S/."
      />
      <NumericPicker
        label="US Dollars"
        value="95.00"
        onChange={() => {}}
        currency="$"
      />
      <NumericPicker
        label="Euros"
        value="88.00"
        onChange={() => {}}
        currency="€"
      />
      <NumericPicker
        label="British Pounds"
        value="75.00"
        onChange={() => {}}
        currency="£"
      />
    </div>
  ),
};
