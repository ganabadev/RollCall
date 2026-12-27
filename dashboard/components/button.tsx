import React from "react";

interface ButtonProps {
  label: string;
}

export default function Button({ label }: ButtonProps) {
  return (
    <button className="w-full p-2 text-white transition-colors rounded-md cursor-pointer bg-primary hover:bg-primary-dark">
      {label}
    </button>
  );
}
