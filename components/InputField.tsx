// components/InputField.tsx
"use client";
import React from "react";

interface InputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputField: React.FC<InputProps> = ({ label, name, type = "text", value, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-semibold">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
    </div>
  );
};

export default InputField;