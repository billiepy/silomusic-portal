"use client";

import React from "react";
import Link from "next/link";
import { HelpCircle, ArrowLeft, Home } from "lucide-react";
import PublicLayout from "@/layouts/PublicLayout";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="flex flex-col items-center justify-center text-center space-y-6 py-20 animate-in fade-in duration-200">
        <div className="p-4 bg-indigo-50 dark:bg-indigo-950/40 rounded-full border border-indigo-100 dark:border-indigo-900/60 text-indigo-600 dark:text-indigo-400">
          <HelpCircle className="w-16 h-16 animate-bounce" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Page Not Found
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 max-w-md">
            The page you are looking for does not exist, has been removed or had its name changed.
          </p>
        </div>

        <div className="flex gap-4">
          <Link href="/">
            <Button variant="outline" className="gap-1.5">
              <ArrowLeft className="w-4 h-4" />
              Back Home
            </Button>
          </Link>
          <Link href="/support">
            <Button className="gap-1.5">
              <Home className="w-4 h-4" />
              Get Support
            </Button>
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}
