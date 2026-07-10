"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Users,
  AlertTriangle,
  Key,
  ShieldAlert,
  Server,
  Activity,
  Database,
  Terminal,
  Cpu,
  Radio,
  FileSpreadsheet,
  Ban,
  Unlock,
  Volume2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import DashboardLayout from "@/layouts/DashboardLayout";
import { useAuth } from "@/hooks/useAuth";
import adminService, { AdminUser, SystemHealth, SystemLog } from "@/services/admin";
import { useToast } from "@/components/ui/Toast";
import StatCard from "@/components/ui/StatCard";
import ChartCard from "@/components/ui/ChartCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

export default function AdminPage() {
  const router = useRouter();
  const { user, isInitializing } = useAuth();
  const { success, error: toastError, info } = useToast();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<"overview" | "users" | "health" | "logs">("overview");
  const [mounted, setMounted] = useState(false);

  // Announcement state
  const [announcementTitle, setAnnouncementTitle] = useState("");
  const [announcementContent, setAnnouncementContent] = useState("");

  // Confirmation state
  const [userToToggleBlock, setUserToToggleBlock] = useState<AdminUser | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auth guard: redirect non-admin users to unauthorized
  useEffect(() => {
    if (!isInitializing && user && user.role !== "admin") {
      router.push("/unauthorized");
    }
  }, [user, isInitializing, router]);

  // Query: System health
  const { data: healthResponse, isLoading: isHealthLoading } = useQuery({
    queryKey: ["admin-health"],
    queryFn: () => adminService.getHealth(),
    enabled: !!user && user.role === "admin",
  });

  // Query: Users list
  const { data: usersResponse, isLoading: isUsersLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => adminService.getUsers(),
    enabled: !!user && user.role === "admin",
  });

  // Query: Logs
  const { data: logsResponse, isLoading: isLogsLoading } = useQuery({
    queryKey: ["admin-logs"],
    queryFn: () => adminService.getLogs(),
    enabled: !!user && user.role === "admin",
  });

  // Mutation: Announcement
  const postAnnouncementMutation = useMutation({
    mutationFn: (data: { title: string; content: string }) =>
      adminService.postAnnouncement(data.title, data.content),
    onSuccess: () => {
      success("Announcement disspatched to all developer portals.");
      setAnnouncementTitle("");
      setAnnouncementContent("");
    },
    onError: (err) => {
      toastError(err.message || "Failed to post announcement");
    },
  });

  // Mutation: Block/Unblock user
  const toggleBlockUserMutation = useMutation({
    mutationFn: (id: string) => adminService.toggleBlockUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      success("User status toggled successfully.");
      setUserToToggleBlock(null);
    },
    onError: (err) => {
      toastError(err.message || "Failed to toggle user lock state");
    },
  });

  const health = healthResponse?.data;
  const users = usersResponse?.data || [];
  const logs = logsResponse?.data || [];

  if (isInitializing || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user.role !== "admin") {
    return null;
  }

  // Pre-configured global analytics usage
  const analyticsData = [
    { date: "Jul 04", calls: 142000 },
    { date: "Jul 05", calls: 154000 },
    { date: "Jul 06", calls: 135000 },
    { date: "Jul 07", calls: 168000 },
    { date: "Jul 08", calls: 174000 },
    { date: "Jul 09", calls: 185000 },
    { date: "Jul 10", calls: 198000 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Admin Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
              <span>Admin Control Panel</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-500 font-semibold uppercase tracking-wider">
                System Admin
              </span>
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Global developer stats, backend node health thresholds and announcement logs.
            </p>
          </div>

          {/* Navigation Tab toggler */}
          <div className="flex flex-wrap bg-neutral-100 dark:bg-neutral-950 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800">
            {(["overview", "users", "health", "logs"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Global Users"
                value={users.length > 0 ? users.length : "1,482"}
                description="Registered developers"
                icon={<Users className="w-5 h-5" />}
              />
              <StatCard
                title="Global API Keys"
                value="3,124"
                description="Active tokens generated"
                icon={<Key className="w-5 h-5" />}
              />
              <StatCard
                title="System Warnings"
                value="0 Warnings"
                description="API gateway filters"
                icon={<AlertTriangle className="w-5 h-5" />}
              />
              <StatCard
                title="Global Performance"
                value="99.98%"
                description="Average node uptime"
                icon={<Server className="w-5 h-5" />}
              />
            </div>

            {/* Global API usage Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ChartCard
                  title="Global API Traffic volume"
                  description="Sum of all track searches, downloads and stream requests"
                >
                  {mounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={analyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="date" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(10, 10, 10, 0.8)",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            borderRadius: "8px",
                            color: "#fff",
                            fontSize: "12px",
                          }}
                        />
                        <Area type="monotone" dataKey="calls" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorCalls)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="w-full h-full bg-neutral-50 dark:bg-neutral-900 rounded-lg" />
                  )}
                </ChartCard>
              </div>

              {/* Announcement Disspatcher */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-indigo-500" />
                    <span>Post Announcement</span>
                  </CardTitle>
                  <CardDescription>Dispatch news notifications to all developer accounts.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      postAnnouncementMutation.mutate({
                        title: announcementTitle,
                        content: announcementContent,
                      });
                    }}
                    className="space-y-4"
                  >
                    <Input
                      id="announce-title"
                      label="Heading"
                      placeholder="e.g. Schedule Maintenance"
                      value={announcementTitle}
                      onChange={(e) => setAnnouncementTitle(e.target.value)}
                      required
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        Content Body
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Detail the message text here..."
                        value={announcementContent}
                        onChange={(e) => setAnnouncementContent(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-lg outline-none"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full"
                      isLoading={postAnnouncementMutation.isPending}
                    >
                      Publish Alert
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Registered Developers</CardTitle>
                <CardDescription>Review verification status and key counts. Lock/Unlock accounts.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Developer Name</TableHead>
                      <TableHead>Email Contact</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>API Keys</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isUsersLoading ? (
                      <TableRow>
                        <TableCell colSpan={6}><LoadingSkeleton className="h-6 w-full" /></TableCell>
                      </TableRow>
                    ) : (
                      users.map((usr) => (
                        <TableRow key={usr.id}>
                          <TableCell className="font-semibold text-neutral-900 dark:text-neutral-100">
                            <div className="flex items-center gap-2">
                              <span>{usr.name}</span>
                              {usr.role === "admin" && (
                                <span className="text-[10px] font-bold uppercase bg-red-500/10 text-red-500 px-1 rounded border border-red-500/20">
                                  Admin
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-xs">{usr.email}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border capitalize ${
                              usr.status === "active"
                                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                            }`}>
                              {usr.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-xs text-neutral-500">
                            {new Date(usr.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="font-mono text-xs font-semibold">{usr.apiKeysCount}</TableCell>
                          <TableCell className="text-right">
                            {usr.role !== "admin" && (
                              <button
                                onClick={() => setUserToToggleBlock(usr)}
                                className={`p-1.5 rounded-lg transition-all ${
                                  usr.status === "active"
                                    ? "text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                                    : "text-neutral-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
                                }`}
                                title={usr.status === "active" ? "Block Account" : "Unblock Account"}
                              >
                                {usr.status === "active" ? <Ban className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                              </button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "health" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {isHealthLoading || !health ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <LoadingSkeleton className="h-24 w-full" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <>
                {/* Node resource thresholds */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* CPU usage */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                        Gateway CPU
                      </CardTitle>
                      <Cpu className="w-5 h-5 text-indigo-500" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                        {health.cpuUsage}%
                      </div>
                      <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 rounded-full"
                          style={{ width: `${health.cpuUsage}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Memory usage */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                        Memory Used
                      </CardTitle>
                      <Server className="w-5 h-5 text-purple-500" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                        {health.memoryUsage.used} / {health.memoryUsage.total} GB
                      </div>
                      <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-600 rounded-full"
                          style={{ width: `${(health.memoryUsage.used / health.memoryUsage.total) * 100}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Storage Usage */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                        Storage Used
                      </CardTitle>
                      <Database className="w-5 h-5 text-emerald-500" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                        {health.storageUsage.used} / {health.storageUsage.total} GB
                      </div>
                      <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full"
                          style={{ width: `${(health.storageUsage.used / health.storageUsage.total) * 100}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Subsystem Health Grids */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Redis */}
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                        Redis Cache Store
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1.5">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold capitalize ${
                        health.redis.status === "online" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                      }`}>
                        {health.redis.status}
                      </span>
                      <p className="text-xs text-neutral-500 mt-1 font-mono">Memory: {health.redis.memoryUsed} MB</p>
                    </CardContent>
                  </Card>

                  {/* Workers */}
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                        Workers Pool
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1.5">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold capitalize ${
                        health.worker.status === "online" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                      }`}>
                        {health.worker.status}
                      </span>
                      <p className="text-xs text-neutral-500 mt-1">Jobs: {health.worker.activeJobs} active / {health.worker.failedJobs} failed</p>
                    </CardContent>
                  </Card>

                  {/* Queues */}
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                        Sync Queues
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1.5">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold capitalize ${
                        health.queue.status === "online" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
                      }`}>
                        {health.queue.status}
                      </span>
                      <p className="text-xs text-neutral-500 mt-1">Delay: {health.queue.latencyMs}ms / {health.queue.pendingJobs} pending</p>
                    </CardContent>
                  </Card>

                  {/* Global Uptime Status */}
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
                        Global Edge API
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1.5">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-bold capitalize ${
                        health.apiStatus === "healthy" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                      }`}>
                        {health.apiStatus}
                      </span>
                      <p className="text-xs text-neutral-500 mt-1">Uptime: 99.98% / Healthy</p>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "logs" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <div>
                  <CardTitle className="text-lg font-bold">System Log Streams</CardTitle>
                  <CardDescription>Live output streams from gateway, auth and worker pool nodes.</CardDescription>
                </div>
                <Terminal className="w-5 h-5 text-neutral-400" />
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Severity</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Message Event</TableHead>
                      <TableHead className="text-right">Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLogsLoading ? (
                      <TableRow>
                        <TableCell colSpan={4}><LoadingSkeleton className="h-6 w-full" /></TableCell>
                      </TableRow>
                    ) : (
                      logs.map((lg) => (
                        <TableRow key={lg.id}>
                          <TableCell>
                            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold border uppercase ${
                              lg.level === "info"
                                ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                                : lg.level === "warn"
                                ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                : "bg-red-500/10 text-red-500 border-red-500/20"
                            }`}>
                              {lg.level}
                            </span>
                          </TableCell>
                          <TableCell className="font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                            {lg.service}
                          </TableCell>
                          <TableCell className="font-mono text-xs max-w-md truncate">{lg.message}</TableCell>
                          <TableCell className="text-xs text-neutral-500 text-right">
                            {new Date(lg.timestamp).toLocaleTimeString()}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Block User Dialog */}
      <ConfirmDialog
        isOpen={!!userToToggleBlock}
        onClose={() => setUserToToggleBlock(null)}
        onConfirm={() => userToToggleBlock && toggleBlockUserMutation.mutate(userToToggleBlock.id)}
        isConfirmLoading={toggleBlockUserMutation.isPending}
        title={userToToggleBlock?.status === "active" ? "Block Developer Account?" : "Unblock Developer Account?"}
        description={
          userToToggleBlock?.status === "active"
            ? `Are you sure you want to block "${userToToggleBlock.name}"? Blocking this developer will instantly suspend all of their active API keys and prevent them from logging in.`
            : `Are you sure you want to unblock "${userToToggleBlock?.name}"? This will restore their dashboard access and activate their API keys.`
        }
        confirmText={userToToggleBlock?.status === "active" ? "Block Account" : "Restore Account"}
        variant={userToToggleBlock?.status === "active" ? "danger" : "primary"}
      />
    </DashboardLayout>
  );
}
