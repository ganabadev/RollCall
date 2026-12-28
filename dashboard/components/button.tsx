import React from "react";

interface ButtonProps {
  label: string;
  onClick?: () => void;
}

export default function Button({ label, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full p-2 text-white transition-colors rounded-md cursor-pointer bg-primary hover:bg-primary-dark"
    >
      {label}
    </button>
  );
}
