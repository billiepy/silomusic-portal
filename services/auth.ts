import apiClient from "@/lib/apiClient";
import { AuthResponse, BaseResponse, User } from "@/types/auth";

export const authService = {
  async login(credentials: Record<string, string>): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login", credentials);
    if (response.success && response.data) {
      localStorage.setItem("silomusic_access_token", response.data.accessToken);
      localStorage.setItem("silomusic_refresh_token", response.data.refreshToken);
      localStorage.setItem("silomusic_user", JSON.stringify(response.data.user));
    }
    return response;
  },

  async register(data: Record<string, string>): Promise<BaseResponse<User>> {
    return apiClient.post<BaseResponse<User>>("/auth/register", data);
  },

  async forgotPassword(email: string): Promise<BaseResponse<void>> {
    return apiClient.post<BaseResponse<void>>("/auth/forgot-password", { email });
  },

  async resetPassword(data: Record<string, string>): Promise<BaseResponse<void>> {
    return apiClient.post<BaseResponse<void>>("/auth/reset-password", data);
  },

  async verifyEmail(token: string): Promise<BaseResponse<void>> {
    return apiClient.post<BaseResponse<void>>("/auth/verify-email", { token });
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout").catch(() => {});
    } finally {
      localStorage.removeItem("silomusic_access_token");
      localStorage.removeItem("silomusic_refresh_token");
      localStorage.removeItem("silomusic_user");
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null;
    const userStr = localStorage.getItem("silomusic_user");
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }
};

export default authService;
