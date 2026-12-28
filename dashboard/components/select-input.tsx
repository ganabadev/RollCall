"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

type SelectInputProps = {
  width?: string;
  name?: string;
  label?: string;
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
};

export default function SelectInput({
  width = "w-full",
  name,
  label,
  value,
  options,
  placeholder = "Select",
  onChange,
  disabled = false,
  required = false,
}: SelectInputProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`flex flex-col gap-2 ${width}`} ref={containerRef}>
      {label && (
        <label className="text-sm tracking-wider text-muted">{label}</label>
      )}

      <input type="hidden" name={name} value={value} required={required} />

      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-full items-center justify-between rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className={value ? "" : "text-muted"}>
            {value || placeholder}
          </span>

          <ChevronDown
            size={16}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="absolute left-0 top-full z-50 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-border bg-card p-1 shadow-lg">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-sm p-2 text-left text-sm transition-colors hover:bg-primary/10 ${
                  value === option
                    ? "bg-primary/10 text-primary"
                    : "text-foreground"
                }`}
              >
                {option}
                {value === option && <Check size={15} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
