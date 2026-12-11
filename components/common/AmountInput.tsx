import React from "react";

interface AmountInputProps {
  amount: string;
  onChange: (value: string) => void;
  currency?: "USD" | "USDC";
}

export function AmountInput({ amount, onChange, currency = "USD" }: AmountInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
      .replace("$", "")
      .replace(",", ".")
      .replace(/[^0-9.]/g, "");
    if (value.split(".").length > 2) return;
    if (value.split(".")[1]?.length > 2) return;

    onChange(value);
  };

  return (
    <input
      aria-label={`Amount in ${currency}`}
      inputMode="decimal"
      placeholder={currency === "USD" ? "$0" : "0 USDC"}
      className="w-full border-none text-center text-5xl font-bold text-gray-900 outline-none focus:ring-0"
      value={amount ? (currency === "USD" ? `$${amount}` : amount) : ""}
      onChange={handleChange}
      style={{ maxWidth: 200 }}
    />
  );
}
