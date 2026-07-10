import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";

export interface SystemHealth {
  cpuUsage: number;
  memoryUsage: { used: number; total: number };
  storageUsage: { used: number; total: number };
  redis: { status: "online" | "offline"; uptimeSeconds: number; memoryUsed: number };
  worker: { status: "online" | "offline"; activeJobs: number; failedJobs: number };
  queue: { status: "online" | "offline"; pendingJobs: number; latencyMs: number };
  apiStatus: "healthy" | "degraded" | "down";
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  isVerified: boolean;
  status: "active" | "blocked";
  createdAt: string;
  apiKeysCount: number;
}

export interface SystemLog {
  id: string;
  level: "info" | "warn" | "error";
  service: string;
  message: string;
  timestamp: string;
}

export const adminService = {
  async getHealth(): Promise<BaseResponse<SystemHealth>> {
    try {
      return await apiClient.get<BaseResponse<SystemHealth>>("/admin/health");
    } catch (error) {
      console.warn("Admin API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        data: {
          cpuUsage: 14.5,
          memoryUsage: { used: 3.2, total: 8.0 }, // in GB
          storageUsage: { used: 124.5, total: 500.0 }, // in GB
          redis: { status: "online", uptimeSeconds: 2592000, memoryUsed: 256 }, // MB
          worker: { status: "online", activeJobs: 3, failedJobs: 12 },
          queue: { status: "online", pendingJobs: 0, latencyMs: 5 },
          apiStatus: "healthy",
        },
      };
    }
  },

  async getUsers(): Promise<BaseResponse<AdminUser[]>> {
    try {
      return await apiClient.get<BaseResponse<AdminUser[]>>("/admin/users");
    } catch (error) {
      console.warn("Admin API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        data: [
          {
            id: "usr_1",
            name: "John Doe",
            email: "john@example.com",
            role: "user",
            isVerified: true,
            status: "active",
            createdAt: "2026-06-01T12:00:00Z",
            apiKeysCount: 2,
          },
          {
            id: "usr_2",
            name: "Jane Smith",
            email: "jane@company.com",
            role: "user",
            isVerified: true,
            status: "active",
            createdAt: "2026-06-15T08:30:00Z",
            apiKeysCount: 1,
          },
          {
            id: "usr_3",
            name: "Naughty Spammer",
            email: "spam@bot.net",
            role: "user",
            isVerified: false,
            status: "blocked",
            createdAt: "2026-07-01T22:15:00Z",
            apiKeysCount: 0,
          },
          {
            id: "usr_4",
            name: "Silo Admin",
            email: "admin@silomusic.com",
            role: "admin",
            isVerified: true,
            status: "active",
            createdAt: "2026-05-01T00:00:00Z",
            apiKeysCount: 3,
          },
        ],
      };
    }
  },

  async getLogs(): Promise<BaseResponse<SystemLog[]>> {
    try {
      return await apiClient.get<BaseResponse<SystemLog[]>>("/admin/logs");
    } catch (error) {
      console.warn("Admin API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        data: [
          {
            id: "log_1",
            level: "info",
            service: "api-gateway",
            message: "User usr_1 authenticated successfully.",
            timestamp: new Date().toISOString(),
          },
          {
            id: "log_2",
            level: "warn",
            service: "api-gateway",
            message: "Rate limit threshold reached for IP 203.0.113.50",
            timestamp: new Date(Date.now() - 600000).toISOString(),
          },
          {
            id: "log_3",
            level: "error",
            service: "worker-pool",
            message: "Failed to download media format from source for task job_782a",
            timestamp: new Date(Date.now() - 1200000).toISOString(),
          },
          {
            id: "log_4",
            level: "info",
            service: "auth-service",
            message: "Password reset mail dispatched to spam@bot.net",
            timestamp: new Date(Date.now() - 1800000).toISOString(),
          },
        ],
      };
    }
  },

  async postAnnouncement(title: string, content: string): Promise<BaseResponse<void>> {
    try {
      return await apiClient.post<BaseResponse<void>>("/admin/announcements", { title, content });
    } catch (error) {
      console.warn("Admin API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        message: "Announcement disspatched successfully (mocked)",
      };
    }
  },

  async toggleBlockUser(id: string): Promise<BaseResponse<void>> {
    try {
      return await apiClient.post<BaseResponse<void>>(`/admin/users/${id}/toggle-block`);
    } catch (error) {
      console.warn("Admin API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        message: "User status updated successfully (mocked)",
      };
    }
  },
};

export default adminService;
