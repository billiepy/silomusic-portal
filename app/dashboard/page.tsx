"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  Key,
  Database,
  Clock,
  CheckCircle,
  AlertCircle,
  FileCode,
  ShieldAlert,
  Search,
  Eye,
  EyeOff,
  Copy,
  Trash2,
  RefreshCw,
  PlusCircle,
  Calendar,
  Lock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

import DashboardLayout from "@/layouts/DashboardLayout";
import dashboardService from "@/services/dashboard";
import apiKeysService, { ApiKey } from "@/services/apiKeys";
import StatCard from "@/components/ui/StatCard";
import ChartCard from "@/components/ui/ChartCard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/Toast";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import SearchBox from "@/components/ui/SearchBox";
import Pagination from "@/components/ui/Pagination";
import EmptyState from "@/components/ui/EmptyState";
import DataGrid from "@/components/ui/DataGrid";
import Alert from "@/components/ui/Alert";

export default function DashboardPage() {
  const { user } = useAuth();
  const { success, error: toastError, info } = useToast();
  const queryClient = useQueryClient();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "keys">("overview");

  // API Keys state
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  
  // Modals state
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyExpiry, setNewKeyExpiry] = useState("");
  const [generatedKeySecret, setGeneratedKeySecret] = useState<string | null>(null);

  // Confirmations state
  const [keyToDelete, setKeyToDelete] = useState<ApiKey | null>(null);
  const [keyToRegenerate, setKeyToRegenerate] = useState<ApiKey | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch Dashboard Stats
  const { data: dashboardResponse, isLoading: isStatsLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => dashboardService.getStats(),
  });

  // Fetch API Keys
  const { data: keysResponse, isLoading: isKeysLoading } = useQuery({
    queryKey: ["api-keys"],
    queryFn: () => apiKeysService.getKeys(),
  });

  // Create Key Mutation
  const createKeyMutation = useMutation({
    mutationFn: (data: { name: string; expiresAt: string | null }) =>
      apiKeysService.createKey(data.name, data.expiresAt),
    onSuccess: (res) => {
      if (res.success && res.data) {
        queryClient.invalidateQueries({ queryKey: ["api-keys"] });
        queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
        setGeneratedKeySecret(res.data.secret || res.data.prefix);
        setNewKeyName("");
        setNewKeyExpiry("");
        success("API Key generated successfully!", "Success");
      }
    },
    onError: (err) => {
      toastError(err.message || "Failed to generate key", "Error");
    },
  });

  // Delete Key Mutation
  const deleteKeyMutation = useMutation({
    mutationFn: (id: string) => apiKeysService.deleteKey(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["api-keys"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      success("API Key deleted permanently.", "Deleted");
      setKeyToDelete(null);
    },
    onError: (err) => {
      toastError(err.message || "Failed to delete key", "Error");
    },
  });

  // Regenerate Key Mutation
  const regenerateKeyMutation = useMutation({
    mutationFn: (id: string) => apiKeysService.regenerateKey(id),
    onSuccess: (res) => {
      if (res.success && res.data) {
        queryClient.invalidateQueries({ queryKey: ["api-keys"] });
        setGeneratedKeySecret(res.data.secret || res.data.prefix);
        success("API Key regenerated successfully!", "Regenerated");
        setKeyToRegenerate(null);
      }
    },
    onError: (err) => {
      toastError(err.message || "Failed to regenerate key", "Error");
    },
  });

  const stats = dashboardResponse?.data;
  const keys = keysResponse?.data || [];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    success("Copied to clipboard!", "Copied");
  };

  const toggleReveal = (id: string) => {
    setRevealedKeys((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter keys by search query
  const filteredKeys = keys.filter(
    (key) =>
      key.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      key.prefix.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const keysPerPage = 5;
  const totalPages = Math.ceil(filteredKeys.length / keysPerPage);
  const paginatedKeys = filteredKeys.slice(
    (currentPage - 1) * keysPerPage,
    currentPage * keysPerPage
  );

  if (isStatsLoading || !stats) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="space-y-2">
            <LoadingSkeleton className="h-8 w-64" />
            <LoadingSkeleton className="h-4 w-96" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <StatCard key={i} title="" value="" isLoading={true} />
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy":
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case "degraded":
        return <AlertCircle className="w-5 h-5 text-amber-500" />;
      default:
        return <ShieldAlert className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Developer Workspace
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Welcome back, <span className="font-semibold text-neutral-900 dark:text-white">{user?.name}</span>. Manage credentials and query statistics.
            </p>
          </div>
          <div className="flex bg-neutral-100 dark:bg-neutral-950 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "overview"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("keys")}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "keys"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              API Keys
            </button>
          </div>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Today's API Requests"
                value={stats.todayRequests.toLocaleString()}
                description="Requests in last 24h"
                icon={<Activity className="w-5 h-5" />}
                trend="+14.2%"
                trendType="up"
              />

              <StatCard
                title="Remaining Quota"
                value={stats.remainingQuota.toLocaleString()}
                description="Daily volume limits"
                icon={<Database className="w-5 h-5" />}
                trend="85.1%"
                trendType="neutral"
              />

              <StatCard
                title="Total API Keys"
                value={keys.length}
                description="Active credentials"
                icon={<Key className="w-5 h-5" />}
              />

              <StatCard
                title="Response Time"
                value={`${stats.averageResponseTime} ms`}
                description="Average latency time"
                icon={<Clock className="w-5 h-5" />}
                trend="-3ms"
                trendType="up"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard
                title="API Requests Volume"
                description="Aggregated calls over the past week"
              >
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats.requestsTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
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
                      <Area type="monotone" dataKey="requests" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full bg-neutral-50 dark:bg-neutral-900 rounded-lg" />
                )}
              </ChartCard>

              <ChartCard
                title="Response Latency Rate"
                description="Average duration metrics per day"
              >
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.requestsTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                      <Bar dataKey="errorRate" fill="#a855f7" radius={[4, 4, 0, 0]} maxBarSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full bg-neutral-50 dark:bg-neutral-900 rounded-lg" />
                )}
              </ChartCard>
            </div>

            {/* Activities Table */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-3">
                    <div>
                      <CardTitle className="text-lg font-bold">Recent Activity</CardTitle>
                      <CardDescription>Live streaming log requests from your API keys</CardDescription>
                    </div>
                    <FileCode className="w-5 h-5 text-neutral-400" />
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Event Request</TableHead>
                          <TableHead>IP Address</TableHead>
                          <TableHead>Timestamp</TableHead>
                          <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {stats.recentActivities.map((act) => (
                          <TableRow key={act.id}>
                            <TableCell className="font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                              {act.event}
                            </TableCell>
                            <TableCell className="font-mono text-xs">{act.ipAddress}</TableCell>
                            <TableCell className="text-xs text-neutral-500">
                              {new Date(act.timestamp).toLocaleTimeString()}
                            </TableCell>
                            <TableCell className="text-right">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border ${
                                act.status === "success"
                                  ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                  : "bg-red-500/10 text-red-500 border-red-500/20"
                              }`}>
                                {act.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card className="h-full flex flex-col justify-between">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">System Status</CardTitle>
                    <CardDescription>Real-time backend service operational rates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 flex-1 flex flex-col justify-center">
                    <div className="flex flex-col items-center justify-center text-center p-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-2xl">
                      {getStatusIcon(stats.apiStatus)}
                      <h4 className="text-lg font-bold text-neutral-900 dark:text-white capitalize mt-2">
                        {stats.apiStatus === "healthy" ? "All Systems Operational" : stats.apiStatus}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1">Uptime is currently running at 99.98%</p>
                    </div>

                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-500 border-b border-neutral-100 dark:border-neutral-900 pb-2">
                        <span>Target Engine</span>
                        <span>Status</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-700 dark:text-neutral-300 font-medium">SiloMusic Streaming Core</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-700 dark:text-neutral-300 font-medium">Database Catalog Mirror</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-neutral-700 dark:text-neutral-300 font-medium">Cache Store Server</span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeTab === "keys" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <Card>
              <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle className="text-lg font-bold">API Access Credentials</CardTitle>
                  <CardDescription>
                    Configure secret keys to authorize API connections from your audio players.
                  </CardDescription>
                </div>
                <Button onClick={() => setIsGenerateModalOpen(true)} size="sm" className="gap-1.5 flex-shrink-0">
                  <PlusCircle className="w-4 h-4" />
                  Generate API Key
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <SearchBox
                      placeholder="Search API keys..."
                      value={searchQuery}
                      onChange={(val) => {
                        setSearchQuery(val);
                        setCurrentPage(1);
                      }}
                      className="max-w-xs"
                    />
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Key Name</TableHead>
                        <TableHead>Secret Prefix / Token</TableHead>
                        <TableHead>Quota Limit</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Expiration</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isKeysLoading ? (
                        Array.from({ length: 3 }).map((_, idx) => (
                          <TableRow key={idx}>
                            <TableCell><LoadingSkeleton className="h-5 w-24" /></TableCell>
                            <TableCell><LoadingSkeleton className="h-5 w-40" /></TableCell>
                            <TableCell><LoadingSkeleton className="h-5 w-16" /></TableCell>
                            <TableCell><LoadingSkeleton className="h-5 w-20" /></TableCell>
                            <TableCell><LoadingSkeleton className="h-5 w-20" /></TableCell>
                            <TableCell><LoadingSkeleton className="h-5 w-12" /></TableCell>
                            <TableCell className="text-right"><LoadingSkeleton className="h-5 w-24 ml-auto" /></TableCell>
                          </TableRow>
                        ))
                      ) : paginatedKeys.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center p-0">
                            <EmptyState
                              title="No API keys found"
                              description={searchQuery ? "No keys matched your search parameters." : "You haven't generated any API keys yet."}
                              action={
                                !searchQuery ? (
                                  <Button onClick={() => setIsGenerateModalOpen(true)} size="sm">
                                    Create Key
                                  </Button>
                                ) : null
                              }
                            />
                          </TableCell>
                        </TableRow>
                      ) : (
                        paginatedKeys.map((key) => {
                          const isRevealed = !!revealedKeys[key.id];
                          const displayToken = isRevealed
                            ? `${key.prefix}••••••••••••••••`
                            : `${key.prefix}••••••••••••••••`;
                          
                          return (
                            <TableRow key={key.id}>
                              <TableCell className="font-semibold text-neutral-900 dark:text-neutral-100">
                                {key.name}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                                  <span>{displayToken}</span>
                                  <button
                                    onClick={() => handleCopy(`${key.prefix}dev_secret_token_placeholder`)}
                                    className="p-1 text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                                    title="Copy API Key"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="space-y-1">
                                  <div className="flex justify-between text-xs text-neutral-500 font-mono">
                                    <span>{key.quotaUsed.toLocaleString()}</span>
                                    <span>/ {key.quotaLimit.toLocaleString()}</span>
                                  </div>
                                  <div className="w-24 h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-indigo-600 rounded-full"
                                      style={{ width: `${Math.min(100, (key.quotaUsed / key.quotaLimit) * 100)}%` }}
                                    />
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="text-xs text-neutral-500">
                                {new Date(key.createdAt).toLocaleDateString()}
                              </TableCell>
                              <TableCell className="text-xs text-neutral-500">
                                {key.expiresAt ? new Date(key.expiresAt).toLocaleDateString() : "Never"}
                              </TableCell>
                              <TableCell>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border capitalize ${
                                  key.status === "active"
                                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                    : key.status === "expired"
                                    ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                    : "bg-neutral-500/10 text-neutral-500 border-neutral-500/20"
                                }`}>
                                  {key.status}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <div className="flex items-center justify-end gap-1">
                                  <button
                                    onClick={() => setKeyToRegenerate(key)}
                                    className="p-1.5 text-neutral-400 hover:text-indigo-500 dark:hover:text-indigo-400 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
                                    title="Regenerate Key"
                                  >
                                    <RefreshCw className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => setKeyToDelete(key)}
                                    className="p-1.5 text-neutral-400 hover:text-red-500 dark:hover:text-red-400 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
                                    title="Delete Key"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })
                      )}
                    </TableBody>
                  </Table>

                  {totalPages > 1 && (
                    <div className="flex justify-end pt-2">
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Generate API Key Modal */}
      <Modal
        isOpen={isGenerateModalOpen}
        onClose={() => {
          setIsGenerateModalOpen(false);
          setGeneratedKeySecret(null);
        }}
        title="Generate API Key"
      >
        {generatedKeySecret ? (
          <div className="space-y-4">
            <Alert variant="warning" title="Save this key now!">
              For security, we show this secret key only once. Copy it now and save it in a safe place.
            </Alert>
            <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-xl flex items-center justify-between font-mono text-xs text-indigo-400 select-all">
              <span className="truncate mr-4">{generatedKeySecret}</span>
              <button
                onClick={() => handleCopy(generatedKeySecret)}
                className="p-1.5 text-neutral-400 hover:text-white rounded bg-neutral-900 border border-neutral-800"
                title="Copy Key"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-end pt-2">
              <Button
                onClick={() => {
                  setIsGenerateModalOpen(false);
                  setGeneratedKeySecret(null);
                }}
              >
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createKeyMutation.mutate({
                name: newKeyName,
                expiresAt: newKeyExpiry ? newKeyExpiry : null,
              });
            }}
            className="space-y-4"
          >
            <Input
              id="key-name"
              label="Key Name"
              placeholder="e.g. Android Mobile App"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              required
            />

            <div className="flex flex-col gap-1.5">
              <label htmlFor="key-expiry" className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Expiration (Optional)
              </label>
              <Input
                id="key-expiry"
                type="date"
                value={newKeyExpiry}
                onChange={(e) => setNewKeyExpiry(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                type="button"
                onClick={() => setIsGenerateModalOpen(false)}
                disabled={createKeyMutation.isPending}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={createKeyMutation.isPending}>
                Create Key
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Delete Key Dialog */}
      <ConfirmDialog
        isOpen={!!keyToDelete}
        onClose={() => setKeyToDelete(null)}
        onConfirm={() => keyToDelete && deleteKeyMutation.mutate(keyToDelete.id)}
        isConfirmLoading={deleteKeyMutation.isPending}
        title="Delete API Key?"
        description={`Are you sure you want to delete the API key "${keyToDelete?.name}"? Any systems currently making requests using this key will immediately be blocked with a 401 Unauthorized status.`}
        confirmText="Delete permanently"
        variant="danger"
      />

      {/* Regenerate Key Dialog */}
      <ConfirmDialog
        isOpen={!!keyToRegenerate}
        onClose={() => setKeyToRegenerate(null)}
        onConfirm={() => keyToRegenerate && regenerateKeyMutation.mutate(keyToRegenerate.id)}
        isConfirmLoading={regenerateKeyMutation.isPending}
        title="Regenerate API Key?"
        description={`Regenerating "${keyToRegenerate?.name}" will instantly revoke the old credentials prefix and activate a new client secret. Systems using the old prefix will receive a 401 status until code is updated.`}
        confirmText="Regenerate"
        variant="danger"
      />
    </DashboardLayout>
  );
}
