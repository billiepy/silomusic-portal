"use client";

import React from "react";
import { Inbox } from "lucide-react";
import { cn } from "@/utils/cn";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title = "No data found",
  description = "There are no records matching your query.",
  icon = <Inbox className="w-12 h-12 text-neutral-400" />,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center p-8 sm:p-12", className)}>
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800/40 mb-4 text-neutral-400">
        {icon}
      </div>
      <h3 className="text-base font-bold text-neutral-900 dark:text-white mb-1.5">
        {title}
      </h3>
      <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xs mb-6">
        {description}
      </p>
      {action}
    </div>
  );
}

export default EmptyState;
