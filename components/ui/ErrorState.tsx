"use client";

import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/utils/cn";
import Button from "./Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  description = "An error occurred while loading this component. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center p-8 sm:p-12", className)}>
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 mb-4 text-red-500">
        <AlertCircle className="w-12 h-12" />
      </div>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-1.5">
        {title}
      </h3>
      <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mb-6">
        {description}
      </p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="gap-1.5">
          <RefreshCw className="w-3.5 h-3.5" />
          Retry Request
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
