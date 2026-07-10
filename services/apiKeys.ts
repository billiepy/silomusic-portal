import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  secret?: string; // Only shown once on creation
  quotaUsed: number;
  quotaLimit: number;
  status: "active" | "revoked" | "expired";
  createdAt: string;
  lastUsedAt: string | null;
  expiresAt: string | null;
}

// In-memory keys list to support mock state changes (e.g. creating/deleting keys)
let mockKeys: ApiKey[] = [
  {
    id: "key_1",
    name: "Development Sandbox",
    prefix: "silo_dev_8a8F",
    quotaUsed: 12482,
    quotaLimit: 100000,
    status: "active",
    createdAt: "2026-06-01T12:00:00Z",
    lastUsedAt: new Date().toISOString(),
    expiresAt: null,
  },
  {
    id: "key_2",
    name: "Production App Main",
    prefix: "silo_live_58c2",
    quotaUsed: 78512,
    quotaLimit: 500000,
    status: "active",
    createdAt: "2026-06-15T08:30:00Z",
    lastUsedAt: new Date(Date.now() - 300000).toISOString(),
    expiresAt: "2027-06-15T08:30:00Z",
  },
  {
    id: "key_3",
    name: "Legacy Integration",
    prefix: "silo_dev_01aB",
    quotaUsed: 50000,
    quotaLimit: 50000,
    status: "expired",
    createdAt: "2025-01-01T00:00:00Z",
    lastUsedAt: "2025-12-31T23:59:59Z",
    expiresAt: "2026-01-01T00:00:00Z",
  },
];

export const apiKeysService = {
  async getKeys(): Promise<BaseResponse<ApiKey[]>> {
    try {
      return await apiClient.get<BaseResponse<ApiKey[]>>("/keys");
    } catch (error) {
      console.warn("Keys API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        message: "Loaded from mock adapter",
        data: [...mockKeys],
      };
    }
  },

  async createKey(name: string, expiresAt: string | null): Promise<BaseResponse<ApiKey>> {
    try {
      return await apiClient.post<BaseResponse<ApiKey>>("/keys", { name, expiresAt });
    } catch (error) {
      console.warn("Keys API unavailable, utilizing mock adapter fallback.", error);
      
      const secret = "silo_live_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const newKey: ApiKey = {
        id: "key_" + Math.random().toString(36).substring(2, 7),
        name,
        prefix: secret.substring(0, 14),
        secret, // Returned once to show the user
        quotaUsed: 0,
        quotaLimit: 100000,
        status: "active",
        createdAt: new Date().toISOString(),
        lastUsedAt: null,
        expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
      };
      
      mockKeys.unshift(newKey);
      
      return {
        success: true,
        message: "API key generated successfully",
        data: newKey,
      };
    }
  },

  async deleteKey(id: string): Promise<BaseResponse<void>> {
    try {
      return await apiClient.delete<BaseResponse<void>>(`/keys/${id}`);
    } catch (error) {
      console.warn("Keys API unavailable, utilizing mock adapter fallback.", error);
      mockKeys = mockKeys.filter((k) => k.id !== id);
      return {
        success: true,
        message: "API key deleted successfully",
      };
    }
  },

  async regenerateKey(id: string): Promise<BaseResponse<ApiKey>> {
    try {
      return await apiClient.post<BaseResponse<ApiKey>>(`/keys/${id}/regenerate`);
    } catch (error) {
      console.warn("Keys API unavailable, utilizing mock adapter fallback.", error);
      
      const keyIndex = mockKeys.findIndex((k) => k.id === id);
      if (keyIndex === -1) {
        throw new Error("Key not found");
      }
      
      const oldKey = mockKeys[keyIndex];
      const secret = "silo_live_" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const updatedKey: ApiKey = {
        ...oldKey,
        prefix: secret.substring(0, 14),
        secret,
        createdAt: new Date().toISOString(),
        lastUsedAt: null,
      };
      
      mockKeys[keyIndex] = updatedKey;
      
      return {
        success: true,
        message: "API Key regenerated successfully",
        data: updatedKey,
      };
    }
  },
};

export default apiKeysService;
