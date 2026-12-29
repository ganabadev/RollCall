import { ReactNode } from "react";

import Loader from "./loader";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  isLoading?: boolean;
  icon?: ReactNode;
  disabled?: boolean;
}

export default function Button({
  children,
  icon,
  onClick,
  isLoading = false,
  disabled,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full p-2 text-white transition-colors rounded-md cursor-pointer bg-primary hover:bg-primary-dark disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <div className="flex items-center justify-center gap-2">
          <Loader />
          <span>Loading...</span>
        </div>
      ) : (
        <span className="flex items-center justify-center gap-2 text-sm capitalize md:gap-3 md:text-base">
          {icon}
          {children}
        </span>
      )}
    </button>
  );
}
