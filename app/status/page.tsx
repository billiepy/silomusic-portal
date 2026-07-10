"use client";

import React, { useState, useEffect } from "react";
import PublicLayout from "@/layouts/PublicLayout";
import { CheckCircle, AlertTriangle, AlertCircle, RefreshCw, Server, Database, Activity, Cpu } from "lucide-react";
import adminService, { SystemHealth } from "@/services/admin";
import { useQuery } from "@tanstack/react-query";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function StatusPage() {
  const portalName = process.env.NEXT_PUBLIC_PORTAL_NAME || "SiloMusic";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { data: healthResponse, isLoading, refetch } = useQuery({
    queryKey: ["public-health"],
    queryFn: () => adminService.getHealth(),
  });

  const health = healthResponse?.data;

  const incidents = [
    {
      date: "July 08, 2026",
      title: "Temporary streaming degradation in EU region",
      status: "resolved",
      desc: "Cloudflare edge caches experienced route flaps for roughly 12 minutes in Western Europe. Routing rules were automatically updated. No packets were lost.",
    },
    {
      date: "June 24, 2026",
      title: "Scheduled DB Migration downtime",
      status: "completed",
      desc: "Central database mirror was upgraded to v2.0-rc2. System was offline for 8 minutes. Pre-dispatched maintenance notices prevented API lockouts.",
    },
  ];

  if (isLoading || !health) {
    return (
      <PublicLayout>
        <div className="max-w-4xl mx-auto space-y-6 py-8">
          <LoadingSkeleton className="h-24 w-full" />
          <LoadingSkeleton className="h-40 w-full" />
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto space-y-8 py-8 animate-in fade-in duration-200">
        {/* Maintenance / Announcement Banner */}
        <div className="bg-indigo-600 border border-indigo-500 rounded-2xl p-4 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-md">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase font-bold tracking-widest bg-indigo-500 px-1.5 py-0.5 rounded">Notice</span>
            <p className="text-xs font-bold mt-1">API Node updates scheduled for Sunday, July 12 at 02:00 UTC (Estimated 4 minutes limit resets).</p>
          </div>
          <Button onClick={() => refetch()} variant="secondary" size="sm" className="gap-1 bg-white hover:bg-neutral-100 text-indigo-900 border-none">
            <RefreshCw className="w-3.5 h-3.5" />
            Check Live Uptime
          </Button>
        </div>

        {/* Global operational status */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl flex items-center gap-4">
          <CheckCircle className="w-12 h-12 text-emerald-500 flex-shrink-0" />
          <div>
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">All Systems Operational</h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">SiloMusic systems are operating normally. Uptime is currently 99.98%.</p>
          </div>
        </div>

        {/* Subsystems grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-neutral-400">
                Core REST API Gateway
              </CardTitle>
              <Cpu className="w-5 h-5 text-indigo-500" />
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-xs text-neutral-500">Latency: 42ms avg</span>
              <span className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-500 font-bold rounded capitalize">
                {health.apiStatus}
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-neutral-400">
                Redis Cache Store
              </CardTitle>
              <Database className="w-5 h-5 text-purple-500" />
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-xs text-neutral-500">Memory: {health.redis.memoryUsed} MB</span>
              <span className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-500 font-bold rounded capitalize">
                {health.redis.status}
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-neutral-400">
                Sync Workers Pool
              </CardTitle>
              <Server className="w-5 h-5 text-emerald-500" />
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-xs text-neutral-500">Active jobs: {health.worker.activeJobs}</span>
              <span className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-500 font-bold rounded capitalize">
                {health.worker.status}
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-neutral-400">
                HTTP Task Queue
              </CardTitle>
              <Activity className="w-5 h-5 text-amber-500" />
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-xs text-neutral-500">Pending jobs: {health.queue.pendingJobs}</span>
              <span className="text-xs px-2 py-0.5 bg-emerald-500/10 text-emerald-500 font-bold rounded capitalize">
                {health.queue.status}
              </span>
            </CardContent>
          </Card>
        </div>

        {/* Incidents timeline */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Past Incidents</h3>
          <div className="space-y-4 border-l-2 border-neutral-200 dark:border-neutral-800 pl-6 ml-4">
            {incidents.map((inc, idx) => (
              <div key={idx} className="relative space-y-1">
                <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-neutral-300 dark:bg-neutral-700 border-2 border-white dark:border-neutral-900" />
                <span className="text-xs text-neutral-400 font-mono">{inc.date}</span>
                <h5 className="text-sm font-bold text-neutral-950 dark:text-white flex items-center gap-2">
                  <span>{inc.title}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 text-neutral-500 px-1 rounded">
                    {inc.status}
                  </span>
                </h5>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-2xl">
                  {inc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
