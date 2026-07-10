import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";

export interface DashboardStats {
  todayRequests: number;
  remainingQuota: number;
  totalKeys: number;
  averageResponseTime: number;
  apiStatus: "healthy" | "degraded" | "down";
  requestsTrend: { date: string; requests: number; errorRate: number }[];
  recentActivities: {
    id: string;
    event: string;
    ipAddress: string;
    timestamp: string;
    status: "success" | "failed";
  }[];
}

export const dashboardService = {
  async getStats(): Promise<BaseResponse<DashboardStats>> {
    try {
      return await apiClient.get<BaseResponse<DashboardStats>>("/dashboard/stats");
    } catch (error) {
      console.warn("Dashboard API unavailable, utilizing mock adapter fallback.", error);
      
      // Mock Adapter Fallback
      return {
        success: true,
        message: "Loaded from mock adapter",
        data: {
          todayRequests: 14820,
          remainingQuota: 85180,
          totalKeys: 3,
          averageResponseTime: 42, // in ms
          apiStatus: "healthy",
          requestsTrend: [
            { date: "Jul 04", requests: 12000, errorRate: 0.1 },
            { date: "Jul 05", requests: 13500, errorRate: 0.2 },
            { date: "Jul 06", requests: 11000, errorRate: 0.05 },
            { date: "Jul 07", requests: 15400, errorRate: 0.3 },
            { date: "Jul 08", requests: 16800, errorRate: 0.15 },
            { date: "Jul 09", requests: 14200, errorRate: 0.12 },
            { date: "Jul 10", requests: 14820, errorRate: 0.08 },
          ],
          recentActivities: [
            {
              id: "act_1",
              event: "GET /v2/tracks/search",
              ipAddress: "192.168.1.104",
              timestamp: new Date().toISOString(),
              status: "success",
            },
            {
              id: "act_2",
              event: "POST /auth/login",
              ipAddress: "192.168.1.104",
              timestamp: new Date(Date.now() - 3600000).toISOString(),
              status: "success",
            },
            {
              id: "act_3",
              event: "GET /v2/stream/trk_9a8B7c",
              ipAddress: "203.0.113.50",
              timestamp: new Date(Date.now() - 7200000).toISOString(),
              status: "failed",
            },
            {
              id: "act_4",
              event: "GET /v2/tracks/search",
              ipAddress: "203.0.113.50",
              timestamp: new Date(Date.now() - 10800000).toISOString(),
              status: "success",
            },
          ],
        },
      };
    }
  },
};

export default dashboardService;
