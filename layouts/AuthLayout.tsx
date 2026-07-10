"use client";

import React from "react";
import Link from "next/link";
import { Music, ArrowLeft } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-neutral-950 text-neutral-100 relative overflow-hidden">
      {/* Decorative background grid and gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      
      {/* Radiant glow spots */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header / Brand */}
      <div className="max-w-7xl mx-auto px-4 w-full h-16 flex items-center justify-between z-10">
        <Link href="/" className="flex items-center space-x-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
            <Music className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            {portalName}
          </span>
        </Link>
        <Link
          href="/"
          className="text-sm text-neutral-400 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portal
        </Link>
      </div>

      {/* Auth Card Container */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12 z-10">
        <div className="w-full max-w-md bg-neutral-900/60 backdrop-blur-xl border border-neutral-800/80 rounded-2xl p-8 shadow-2xl">
          {children}
        </div>
      </main>

      {/* Footer */}
      <div className="w-full text-center py-6 text-xs text-neutral-600 border-t border-neutral-900 z-10">
        &copy; {new Date().getFullYear()} {portalName} Developer Portal. All rights reserved.
      </div>
    </div>
  );
}

export default AuthLayout;
