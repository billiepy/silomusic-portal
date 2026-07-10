"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/utils/cn";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
  isLoading?: boolean;
  className?: string;
}

export function StatCard({
  title,
  value,
  description,
  icon,
  trend,
  trendType = "neutral",
  isLoading = false,
  className,
}: StatCardProps) {
  if (isLoading) {
    return (
      <Card className={cn("overflow-hidden animate-pulse", className)}>
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div className="space-y-2.5 flex-1">
              <div className="h-3 w-1/3 bg-neutral-200 dark:bg-neutral-800 rounded" />
              <div className="h-7 w-2/3 bg-neutral-200 dark:bg-neutral-800 rounded" />
            </div>
            <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
          </div>
          <div className="h-3 w-1/2 bg-neutral-200 dark:bg-neutral-800 rounded mt-4" />
        </CardContent>
      </Card>
    );
  }

  const trendColors = {
    up: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10",
    down: "text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10",
    neutral: "text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/50",
  };

  const TrendIcon = trendType === "up" ? ArrowUpRight : trendType === "down" ? ArrowDownRight : null;

  return (
    <Card className={cn("group hover:shadow-md hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-200", className)}>
      <CardContent className="p-6 flex flex-col justify-between h-full">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500 group-hover:text-neutral-600 dark:group-hover:text-neutral-400 transition-colors">
              {title}
            </p>
            <h4 className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
              {value}
            </h4>
          </div>
          {icon && (
            <div className="p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800/40 text-neutral-500 group-hover:text-indigo-500 transition-colors">
              {icon}
            </div>
          )}
        </div>

        {(description || trend) && (
          <div className="flex items-center gap-2 mt-4 text-xs font-medium">
            {trend && (
              <span className={cn("inline-flex items-center px-1.5 py-0.5 rounded gap-0.5", trendColors[trendType])}>
                {TrendIcon && <TrendIcon className="w-3 h-3" />}
                {trend}
              </span>
            )}
            {description && <span className="text-neutral-500 dark:text-neutral-400 truncate">{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default StatCard;
