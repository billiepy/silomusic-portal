"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";

export default function PrivacyPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto space-y-8 py-8 animate-in fade-in duration-200">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-neutral-400 mt-1">Last Updated: July 10, 2026</p>
        </div>

        <div className="prose dark:prose-invert text-xs text-neutral-600 dark:text-neutral-400 space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">1. Data Collection</h4>
            <p>
              We collect developer details (e.g. email address, billing contacts) solely to manage accounts and authenticate access tokens. We do not track audio stream contents or parse client playlists.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">2. Log Retention</h4>
            <p>
              API request logs (containing IP address, request method, status, and API key prefix) are retained for 7 days to support rate limit checks, security audits, and latency investigations. Logs are permanently wiped afterwards.
            </p>
          </section>

          <section className="space-y-2">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white">3. Security Controls</h4>
            <p>
              API keys are stored using irreversible bcrypt hashing formats. It is your responsibility to safeguard generated client secrets.
            </p>
          </section>
        </div>
      </div>
    </PublicLayout>
  );
}
