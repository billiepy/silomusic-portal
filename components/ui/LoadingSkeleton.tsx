"use client";

import React from "react";
import { cn } from "@/utils/cn";

export function LoadingSkeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800/80", className)}
      {...props}
    />
  );
}

export default LoadingSkeleton;
