"use client";

import React from "react";
import PublicLayout from "@/layouts/PublicLayout";
import { BookOpen, HelpCircle, FileText, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";

export default function SupportPage() {
  const supportUrl = process.env.NEXT_PUBLIC_SUPPORT_URL || "https://support.silomusic.com";

  const channels = [
    {
      icon: <BookOpen className="w-8 h-8 text-indigo-500" />,
      title: "Interactive Docs",
      desc: "Search catalog endpoints, look up error code listings, and read through multi-language SDK templates.",
      link: "/docs",
      label: "Open Docs",
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-purple-500" />,
      title: "Community Forums",
      desc: "Participate in development threads, share player configurations, and review guides made by other engineers.",
      link: "https://discord.gg/silomusic",
      label: "Join Community",
      external: true,
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-emerald-500" />,
      title: "Uptime Health Status",
      desc: "Check live operational state parameters of streaming nodes, databases, Redis pools, and queues.",
      link: "/status",
      label: "View Status",
    },
  ];

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto space-y-12 py-8 animate-in fade-in duration-200">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Developer Support Center
          </h1>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
            Find resolutions for query rate limits, billing updates, or stream connection issues.
          </p>
        </div>

        {/* Support Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {channels.map((channel, idx) => (
            <Card key={idx} className="flex flex-col justify-between">
              <CardHeader className="space-y-4">
                <div className="p-3 bg-neutral-50 dark:bg-neutral-900 w-fit rounded-xl">
                  {channel.icon}
                </div>
                <div>
                  <CardTitle className="text-base font-bold">{channel.title}</CardTitle>
                  <CardDescription className="text-xs text-neutral-400 mt-1 leading-relaxed">
                    {channel.desc}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-0 pb-6 px-6">
                {channel.external ? (
                  <a
                    href={channel.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-indigo-500 hover:text-indigo-400 font-bold flex items-center gap-1"
                  >
                    <span>{channel.label}</span>
                    <span>→</span>
                  </a>
                ) : (
                  <Link
                    href={channel.link}
                    className="text-xs text-indigo-500 hover:text-indigo-400 font-bold flex items-center gap-1"
                  >
                    <span>{channel.label}</span>
                    <span>→</span>
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Urgent ticket card */}
        <Card className="bg-neutral-50 dark:bg-neutral-950/20 border-dashed border-neutral-200 dark:border-neutral-800">
          <CardContent className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1">
              <h4 className="font-bold text-neutral-900 dark:text-white">Need developer billing or critical SLA support?</h4>
              <p className="text-xs text-neutral-400">Our customer support desk responds to critical issues in under 24 hours.</p>
            </div>
            <a
              href={supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 rounded-lg shadow"
            >
              Open Support Ticket
            </a>
          </CardContent>
        </Card>
      </div>
    </PublicLayout>
  );
}
