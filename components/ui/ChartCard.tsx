"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

interface ChartCardProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
}

export function ChartCard({
  title,
  description,
  children,
  isLoading = false,
  className,
}: ChartCardProps) {
  if (isLoading) {
    return (
      <Card className={cn("overflow-hidden animate-pulse", className)}>
        <CardHeader className="p-6 pb-0 space-y-2">
          <div className="h-4 w-1/4 bg-neutral-200 dark:bg-neutral-800 rounded" />
          <div className="h-3 w-1/3 bg-neutral-200 dark:bg-neutral-800 rounded" />
        </CardHeader>
        <CardContent className="p-6 pt-6">
          <div className="h-[240px] w-full bg-neutral-100 dark:bg-neutral-900 rounded-lg flex items-center justify-center">
            <div className="h-6 w-1/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("hover:shadow-md transition-all duration-200", className)}>
      <CardHeader className="p-6 pb-0">
        <CardTitle className="text-lg font-bold text-neutral-900 dark:text-white">
          {title}
        </CardTitle>
        {description && (
          <CardDescription className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            {description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="p-6 pt-6">
        <div className="h-[240px] w-full relative">
          {children}
        </div>
      </CardContent>
    </Card>
  );
}

export default ChartCard;
