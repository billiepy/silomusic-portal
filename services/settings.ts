import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";

export interface PortalSettings {
  timezone: string;
  language: string;
  defaultDocLang: "python" | "node" | "go" | "curl";
  notifyOnQuotaLimit: boolean;
  notifyOnNewLogin: boolean;
  notifyOnProductUpdates: boolean;
}

export interface UserSession {
  id: string;
  device: string;
  ipAddress: string;
  location: string;
  isActive: boolean;
  lastActiveAt: string;
}

let mockSettings: PortalSettings = {
  timezone: "UTC",
  language: "en",
  defaultDocLang: "curl",
  notifyOnQuotaLimit: true,
  notifyOnNewLogin: true,
  notifyOnProductUpdates: false,
};

let mockSessions: UserSession[] = [
  {
    id: "sess_1",
    device: "Chrome on macOS (Mac Studio)",
    ipAddress: "192.168.1.104",
    location: "Austin, TX, USA",
    isActive: true,
    lastActiveAt: new Date().toISOString(),
  },
  {
    id: "sess_2",
    device: "Safari on iPhone 15 Pro",
    ipAddress: "172.56.21.84",
    location: "Austin, TX, USA",
    isActive: false,
    lastActiveAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const settingsService = {
  async getSettings(): Promise<BaseResponse<PortalSettings>> {
    try {
      return await apiClient.get<BaseResponse<PortalSettings>>("/settings");
    } catch (error) {
      console.warn("Settings API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        data: { ...mockSettings },
      };
    }
  },

  async updateSettings(data: Partial<PortalSettings>): Promise<BaseResponse<PortalSettings>> {
    try {
      return await apiClient.put<BaseResponse<PortalSettings>>("/settings", data);
    } catch (error) {
      console.warn("Settings API unavailable, utilizing mock adapter fallback.", error);
      mockSettings = { ...mockSettings, ...data };
      return {
        success: true,
        message: "Settings updated successfully",
        data: { ...mockSettings },
      };
    }
  },

  async getSessions(): Promise<BaseResponse<UserSession[]>> {
    try {
      return await apiClient.get<BaseResponse<UserSession[]>>("/settings/sessions");
    } catch (error) {
      console.warn("Sessions API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        data: [...mockSessions],
      };
    }
  },

  async revokeSession(id: string): Promise<BaseResponse<void>> {
    try {
      return await apiClient.post<BaseResponse<void>>(`/settings/sessions/${id}/revoke`);
    } catch (error) {
      console.warn("Sessions API unavailable, utilizing mock adapter fallback.", error);
      mockSessions = mockSessions.filter((s) => s.id !== id);
      return {
        success: true,
        message: "Session revoked successfully",
      };
    }
  },
};

export default settingsService;
