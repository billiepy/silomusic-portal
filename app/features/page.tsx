"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";
import { Search, Play, Key, Radio, Layers, Laptop } from "lucide-react";

export default function FeaturesPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";

  const featureList = [
    {
      icon: <Search className="w-8 h-8 text-indigo-500" />,
      title: "Fuzzy Catalog Search",
      desc: "Instant search matching across millions of high-quality titles, artists, and playlists. Filter dynamically by genres or release date range.",
    },
    {
      icon: <Play className="w-8 h-8 text-purple-500" />,
      title: "CDN Audio Stream URL Generators",
      desc: "Generates secure, edge-cached stream links encoded in standard 320kbps MP3 or CD-quality FLAC formats.",
    },
    {
      icon: <Radio className="w-8 h-8 text-emerald-500" />,
      title: "Real-time Event Webhooks",
      desc: "Synchronize catalog additions, updates, or metadata shifts instantly using our reliable, auto-retrying HTTP post hooks.",
    },
    {
      icon: <Layers className="w-8 h-8 text-pink-500" />,
      title: "Smart Cache Replication",
      desc: "Edge nodes fetch from central databases and mirror query results globally, minimizing catalog request round-trips.",
    },
    {
      icon: <Key className="w-8 h-8 text-amber-500" />,
      title: "Granular Token Scopes",
      desc: "Limit API keys to specific permissions (e.g. read-only metadata search, streaming-only, admin webhook adjustments).",
    },
    {
      icon: <Laptop className="w-8 h-8 text-blue-500" />,
      title: "Interactive Sandbox Playground",
      desc: "Test endpoints, review headers, and inspect response latency values directly inside our online developer workspace.",
    },
  ];

  return (
    <PublicLayout>
      <div className="max-w-5xl mx-auto space-y-12 py-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Features & Capabilities
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
            Everything you need to build next-generation audio apps, streaming players, and catalog syncers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureList.map((item, idx) => (
            <div
              key={idx}
              className="p-8 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl flex gap-5 hover:shadow-md hover:border-indigo-500/30 transition-all duration-300"
            >
              <div className="flex-shrink-0">{item.icon}</div>
              <div className="space-y-2">
                <h4 className="font-bold text-neutral-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
