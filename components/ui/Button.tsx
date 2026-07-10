"use client";

import React, { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

    const variants = {
      primary:
        "bg-indigo-600 hover:bg-indigo-500 text-white focus:ring-indigo-500 shadow-md shadow-indigo-600/15 border border-transparent dark:focus:ring-offset-neutral-950",
      secondary:
        "bg-neutral-100 hover:bg-neutral-200 text-neutral-900 focus:ring-neutral-500 border border-transparent dark:bg-neutral-800 dark:hover:bg-neutral-700 dark:text-neutral-100",
      outline:
        "bg-transparent border border-neutral-300 hover:bg-neutral-50 text-neutral-700 focus:ring-neutral-500 dark:border-neutral-700 dark:hover:bg-neutral-800 dark:text-neutral-300",
      danger:
        "bg-red-600 hover:bg-red-500 text-white focus:ring-red-500 shadow-md shadow-red-600/15 border border-transparent dark:focus:ring-offset-neutral-950",
      ghost:
        "bg-transparent hover:bg-neutral-100 text-neutral-700 dark:hover:bg-neutral-900 dark:text-neutral-300 border border-transparent",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs gap-1.5",
      md: "px-4 py-2 text-sm gap-2",
      lg: "px-5 py-2.5 text-base gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
