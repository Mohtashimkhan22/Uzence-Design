import React, { useState } from "react";
import { cn } from "../../utils/cn";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
  clearable?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
}) => {
  const [internalValue, setInternalValue] = useState(value ?? "");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInternalValue(e.target.value);
    onChange?.(e);
  };

  const clearInput = () => {
    setInternalValue("");
    onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
  };

  const inputSize = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  }[size];

  const inputVariant = {
    filled: "bg-gray-100 border border-transparent focus:border-blue-500",
    outlined: "border border-gray-300 focus:border-blue-500",
    ghost: "bg-transparent border-b border-gray-300 focus:border-blue-500",
  }[variant];

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <input
          type={type === "password" && showPassword ? "text" : type}
          placeholder={placeholder}
          value={internalValue}
          onChange={handleChange}
          disabled={disabled || loading}
          aria-invalid={invalid}
          aria-disabled={disabled}
          className={cn(
            "w-full rounded-md outline-none transition-all disabled:bg-gray-200 disabled:cursor-not-allowed",
            inputSize,
            inputVariant,
            invalid && "border-red-500 focus:border-red-500"
          )}
        />
        {clearable && internalValue && (
          <button
            type="button"
            onClick={clearInput}
            className="absolute right-2 text-gray-500 hover:text-gray-700"
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-2 text-gray-500 hover:text-gray-700"
            aria-label="Toggle password visibility"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}
        {loading && (
          <div className="absolute right-2 animate-spin border-2 border-blue-500 border-t-transparent rounded-full w-4 h-4"></div>
        )}
      </div>
      {helperText && !invalid && (
        <span className="text-xs text-gray-500">{helperText}</span>
      )}
      {invalid && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </div>
  );
};
