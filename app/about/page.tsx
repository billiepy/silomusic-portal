"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";
import { Music, Shield, Cpu, Users } from "lucide-react";

export default function AboutPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto space-y-12 py-8">
        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            About {portalName}
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
            Democratizing high-fidelity audio streams and catalog metadata.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 space-y-6">
          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            SiloMusic was built by a group of audiophiles and software engineers who were tired of heavy, restrictive audio APIs. We believe that accessing song metadata, query catalogs, and stream channels should be open, secure, and incredibly fast.
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            By leveraging edge workers and globally distributed replication caches, we bring low-latency stream packets to mobile apps, voice assistants, and hardware players.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-4">
            <Cpu className="w-8 h-8 text-indigo-500" />
            <h4 className="font-bold">Edge Accelerated</h4>
            <p className="text-xs text-neutral-500">Responses are generated closest to your application, avoiding long database hops.</p>
          </div>
          <div className="p-6 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-4">
            <Shield className="w-8 h-8 text-purple-500" />
            <h4 className="font-bold">Privacy Conscious</h4>
            <p className="text-xs text-neutral-500">We do not track user streams. Keys and payloads are encrypted with granular token scopes.</p>
          </div>
          <div className="p-6 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-4">
            <Users className="w-8 h-8 text-emerald-500" />
            <h4 className="font-bold">Developer First</h4>
            <p className="text-xs text-neutral-500">Clean specifications, robust mock environments, and multi-language SDKs.</p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
