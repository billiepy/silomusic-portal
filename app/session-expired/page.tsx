"use client";

import React from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import AuthLayout from "@/layouts/AuthLayout";
import Button from "@/components/ui/Button";

export default function SessionExpiredPage() {
  return (
    <AuthLayout>
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <div className="bg-amber-500/10 p-3 rounded-full text-amber-400">
          <Clock className="w-12 h-12" />
        </div>
        <h1 className="text-2xl font-bold text-white">Session Expired</h1>
        <p className="text-sm text-neutral-400">
          Your active session has expired or you have been signed out. Please sign in again to resume your session.
        </p>
        <div className="w-full pt-4">
          <Link href="/login">
            <Button className="w-full">Sign In Again</Button>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
