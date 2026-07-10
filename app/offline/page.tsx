"use client";

import React from "react";
import Link from "next/link";
import { WifiOff, RotateCw, Home } from "lucide-react";
import PublicLayout from "@/layouts/PublicLayout";
import Button from "@/components/ui/Button";

export default function OfflinePage() {
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <PublicLayout>
      <div className="flex flex-col items-center justify-center text-center space-y-6 py-20 animate-in fade-in duration-200">
        <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-full border border-red-100 dark:border-red-900/40 text-red-500">
          <WifiOff className="w-16 h-16 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Connection Lost
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md">
            You are currently offline. Please check your internet connection and try reloading the page.
          </p>
        </div>

        <div className="flex gap-4">
          <Button onClick={handleReload} className="gap-1.5">
            <RotateCw className="w-4 h-4" />
            Reload Page
          </Button>
          <Link href="/">
            <Button variant="outline" className="gap-1.5">
              <Home className="w-4 h-4" />
              Back Home
            </Button>
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}
