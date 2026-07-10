"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";
import { GitCommit, Star, Code, ArrowUpRight } from "lucide-react";

export default function ChangelogPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  const logs = [
    {
      version: "v2.1.0",
      date: "July 10, 2026",
      title: "Audio codec extensions & speed gains",
      changes: [
        "Added high-fidelity FLAC stream format mapping to GET /v2/stream/:id.",
        "Edge-cached REST searches now resolve 20% faster globally.",
        "Unified developer portal workspace with key generation and logs panels.",
      ],
      type: "feature",
    },
    {
      version: "v2.0.4",
      date: "June 15, 2026",
      title: "Granular access scope releases",
      changes: [
        "Supported read-only, stream-only, and admin webhook key authorization tags.",
        "Patched validation vulnerabilities on email confirmation requests.",
      ],
      type: "patch",
    },
    {
      version: "v2.0.0",
      date: "May 01, 2026",
      title: "Official API v2.0 Release",
      changes: [
        "Redesigned the audio streaming engine for edge performance.",
        "Launched unified JSON response shapes for catalog queries.",
        "Integrated rate limiting policies to prevent system abuse.",
      ],
      type: "major",
    },
  ];

  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto space-y-12 py-8 animate-in fade-in duration-200">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            System Changelog
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
            Stay updated with our weekly REST endpoint updates and audio engine releases.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-neutral-200 dark:border-neutral-800 pl-8 ml-6">
          {logs.map((log, idx) => (
            <div key={idx} className="relative mb-12 last:mb-0 space-y-2">
              {/* Dot marker */}
              <span className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-indigo-600 border-4 border-white dark:border-neutral-900 flex items-center justify-center text-white shadow">
                <GitCommit className="w-3.5 h-3.5" />
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {log.version}
                </span>
                <span className="text-neutral-300 dark:text-neutral-800">|</span>
                <span className="text-xs text-neutral-400">{log.date}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border capitalize ${
                  log.type === "major"
                    ? "bg-red-500/10 text-red-500 border-red-500/20"
                    : log.type === "feature"
                    ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/20"
                    : "bg-neutral-500/10 text-neutral-500 border-neutral-500/20"
                }`}>
                  {log.type}
                </span>
              </div>

              <h4 className="text-lg font-bold text-neutral-900 dark:text-white mt-1">
                {log.title}
              </h4>

              <ul className="list-disc pl-5 space-y-1.5 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed pt-2">
                {log.changes.map((change, cidx) => (
                  <li key={cidx}>{change}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
