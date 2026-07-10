"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import AuthLayout from "@/layouts/AuthLayout";
import Button from "@/components/ui/Button";

export default function UnauthorizedPage() {
  return (
    <AuthLayout>
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <div className="bg-red-500/10 p-3 rounded-full text-red-400">
          <ShieldAlert className="w-12 h-12" />
        </div>
        <h1 className="text-2xl font-bold text-white">Access Denied</h1>
        <p className="text-sm text-neutral-400">
          You do not have the required permissions to view this resource. If you believe this is a mistake, contact administration.
        </p>
        <div className="w-full pt-4 space-y-2">
          <Link href="/dashboard" className="block">
            <Button className="w-full">Back to Dashboard</Button>
          </Link>
          <Link href="/" className="block">
            <Button variant="ghost" className="w-full">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
