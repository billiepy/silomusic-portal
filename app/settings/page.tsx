"use client";

import React, { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Moon, Sun, ShieldAlert, Key, Bell, Globe, Languages, LogOut } from "lucide-react";

import DashboardLayout from "@/layouts/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import settingsService, { PortalSettings, UserSession } from "@/services/settings";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/components/ui/Toast";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/Table";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { success, error: toastError, info } = useToast();
  const queryClient = useQueryClient();

  // Fetch settings
  const { data: settingsResponse, isLoading: isSettingsLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: () => settingsService.getSettings(),
  });

  // Fetch active sessions
  const { data: sessionsResponse, isLoading: isSessionsLoading } = useQuery({
    queryKey: ["sessions"],
    queryFn: () => settingsService.getSessions(),
  });

  const settings = settingsResponse?.data;
  const sessions = sessionsResponse?.data || [];

  // Update Settings Mutation
  const updateSettingsMutation = useMutation({
    mutationFn: (data: Partial<PortalSettings>) => settingsService.updateSettings(data),
    onSuccess: (res) => {
      if (res.success && res.data) {
        queryClient.setQueryData(["settings"], res);
        success("Configurations updated successfully!");
      }
    },
    onError: (err) => {
      toastError(err.message || "Failed to update settings");
    },
  });

  // Revoke Session Mutation
  const revokeSessionMutation = useMutation({
    mutationFn: (id: string) => settingsService.revokeSession(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sessions"] });
      success("Session revoked successfully.");
    },
    onError: (err) => {
      toastError(err.message || "Failed to revoke session");
    },
  });

  const handleToggleNotification = (key: keyof PortalSettings) => {
    if (!settings) return;
    updateSettingsMutation.mutate({ [key]: !settings[key] });
  };

  const handleSelectChange = (key: keyof PortalSettings, val: string) => {
    updateSettingsMutation.mutate({ [key]: val });
  };

  if (isSettingsLoading || !settings) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="space-y-2">
            <LoadingSkeleton className="h-8 w-64" />
            <LoadingSkeleton className="h-4 w-96" />
          </div>
          <Card>
            <CardContent className="p-6">
              <LoadingSkeleton className="h-40 w-full" />
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Portal Settings
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Configure appearance theme preferences, webhook notification rules, default SDK scopes and manage active login sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-2 space-y-6">
            {/* Theme & Design Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Theme & Appearance</CardTitle>
                <CardDescription>Configure the base portal styling rules for your account view.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => setTheme("dark")}
                    className={`flex-1 flex items-center justify-center p-4 border rounded-xl gap-3 transition-all ${
                      theme === "dark"
                        ? "border-indigo-600 bg-indigo-50/5 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-semibold"
                        : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <Moon className="w-5 h-5 text-indigo-400" />
                    <div className="text-left text-sm">
                      <p className="font-bold">Dark Mode</p>
                      <p className="text-xs text-neutral-400 mt-0.5">High-contrast, recommended theme</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setTheme("light")}
                    className={`flex-1 flex items-center justify-center p-4 border rounded-xl gap-3 transition-all ${
                      theme === "light"
                        ? "border-indigo-600 bg-indigo-50/5 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-semibold"
                        : "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <Sun className="w-5 h-5 text-amber-500" />
                    <div className="text-left text-sm">
                      <p className="font-bold">Light Mode</p>
                      <p className="text-xs text-neutral-500 mt-0.5">Classical look, daylight support</p>
                    </div>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Notification Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Notification Rules</CardTitle>
                <CardDescription>Determine when the system alerts you via email.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Rule 1 */}
                <div className="flex justify-between items-center py-2 border-b border-neutral-100 dark:border-neutral-900">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-white">API Quota Alerts</span>
                    <span className="text-xs text-neutral-500">Email warning alerts when your API key approaches 80% limit</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifyOnQuotaLimit}
                    onChange={() => handleToggleNotification("notifyOnQuotaLimit")}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </div>

                {/* Rule 2 */}
                <div className="flex justify-between items-center py-2 border-b border-neutral-100 dark:border-neutral-900">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-white">New Device Alerts</span>
                    <span className="text-xs text-neutral-500">Security email notification whenever a new IP logs in</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifyOnNewLogin}
                    onChange={() => handleToggleNotification("notifyOnNewLogin")}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </div>

                {/* Rule 3 */}
                <div className="flex justify-between items-center py-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-neutral-900 dark:text-white">System Releases</span>
                    <span className="text-xs text-neutral-500">Weekly updates containing new audio endpoint libraries</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.notifyOnProductUpdates}
                    onChange={() => handleToggleNotification("notifyOnProductUpdates")}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Session Management */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Active Developer Sessions</CardTitle>
                <CardDescription>Manage browser sessions currently authenticated with your profile.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Browser Device</TableHead>
                      <TableHead>IP Address / Location</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isSessionsLoading ? (
                      <TableRow>
                        <TableCell colSpan={4}><LoadingSkeleton className="h-6 w-full" /></TableCell>
                      </TableRow>
                    ) : (
                      sessions.map((sess) => (
                        <TableRow key={sess.id}>
                          <TableCell className="font-semibold text-xs">
                            <div className="flex flex-col gap-0.5">
                              <span>{sess.device}</span>
                              {sess.isActive && (
                                <span className="text-[10px] w-fit font-bold uppercase tracking-wider text-emerald-500 bg-emerald-500/10 px-1 rounded">
                                  Current Session
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="font-mono text-[11px] text-neutral-500">{sess.ipAddress}</div>
                            <div className="text-[11px] text-neutral-400 mt-0.5">{sess.location}</div>
                          </TableCell>
                          <TableCell className="text-xs text-neutral-500">
                            {sess.isActive ? "Online Now" : new Date(sess.lastActiveAt).toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            {!sess.isActive && (
                              <button
                                onClick={() => revokeSessionMutation.mutate(sess.id)}
                                className="p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all"
                                title="Revoke Device Access"
                              >
                                <LogOut className="w-4 h-4" />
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

          {/* Regional Settings Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Localization & Guides</CardTitle>
                <CardDescription>Set display time and SDK document styles.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Timezone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    System Timezone
                  </label>
                  <select
                    value={settings.timezone}
                    onChange={(e) => handleSelectChange("timezone", e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-lg outline-none"
                  >
                    <option value="UTC">UTC (Universal Time)</option>
                    <option value="America/Chicago">GMT-6 (Central US Time)</option>
                    <option value="Europe/London">GMT+0 (London Time)</option>
                    <option value="Asia/Tokyo">GMT+9 (Tokyo Time)</option>
                  </select>
                </div>

                {/* Interface Language */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Interface Language
                  </label>
                  <select
                    value={settings.language}
                    onChange={(e) => handleSelectChange("language", e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-lg outline-none"
                  >
                    <option value="en">English (US)</option>
                    <option value="es">Español</option>
                    <option value="ja">日本語</option>
                  </select>
                </div>

                {/* Default Doc SDK */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Default Documentation SDK
                  </label>
                  <select
                    value={settings.defaultDocLang}
                    onChange={(e) => handleSelectChange("defaultDocLang", e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-lg outline-none"
                  >
                    <option value="curl">cURL HTTP Requests</option>
                    <option value="python">Python SDK Wrapper</option>
                    <option value="node">Node.js Axios Library</option>
                    <option value="go">Go Net/Http Package</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
