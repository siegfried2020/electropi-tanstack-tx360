import { useState } from "react";

interface ToggleProps {
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ defaultChecked = false, onChange, disabled = false }: ToggleProps) {
  const [enabled, setEnabled] = useState(defaultChecked);

  const handleToggle = () => {
    if (disabled) return;
    const next = !enabled;
    setEnabled(next);
    onChange?.(next);
  };

  return (
    <button
    type="button"
    role="switch"
    aria-checked={enabled}
    onClick={handleToggle}
    className={`
      relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200
      focus:outline-none
      ${enabled ? "bg-blue-500" : "bg-gray-300"}
    `}
  >
    <span
      className={`
        inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200
        ${enabled
          ? "translate-x-6 rtl:-translate-x-6"   // ← RTL fix
          : "translate-x-1 rtl:-translate-x-1"   // ← RTL fix
        }
      `}
    />
  </button>
  );
}