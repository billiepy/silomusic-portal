"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";

export default function TermsPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto space-y-8 py-8 animate-in fade-in duration-200">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Terms of Use
          </h1>
          <p className="text-xs text-neutral-400 mt-1">Last Updated: July 10, 2026</p>
        </div>

        <div className="prose dark:prose-invert text-xs text-neutral-600 dark:text-neutral-400 space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">1. Acceptable API Usage</h4>
            <p>
              By generating API credentials inside the {portalName} Developer Portal, you agree to access our media streaming servers and database mirrors in a lawful manner. Reverse-engineering streams, spamming queries, or exceeding allocated sandbox limits intentionally will result in key revocation.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">2. Rate Limiting Policy</h4>
            <p>
              Free/Sandbox keys are strictly limited to 60 requests per hour. Developers must implement local client-side caches to minimize redundant requests to our edge routers.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">3. Intellectual Property</h4>
            <p>
              Audio metadata and streaming formats distributed via SiloMusic remain the intellectual property of their respective creators. You are solely responsible for ensuring appropriate streaming licenses are held for commercial deployment.
            </p>
          </section>
        </div>
      </div>
    </PublicLayout>
  );
}
