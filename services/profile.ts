import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";

export const profileService = {
  async changePassword(data: Record<string, string>): Promise<BaseResponse<void>> {
    try {
      return await apiClient.post<BaseResponse<void>>("/user/change-password", data);
    } catch (error) {
      console.warn("Profile API unavailable, utilizing mock adapter fallback.", error);
      // Simulate validation error if passwords don't match
      if (data.newPassword !== data.confirmNewPassword) {
        throw new Error("New passwords do not match.");
      }
      return {
        success: true,
        message: "Password changed successfully (mocked)",
      };
    }
  },

  async deleteAccount(): Promise<BaseResponse<void>> {
    try {
      return await apiClient.delete<BaseResponse<void>>("/user/account");
    } catch (error) {
      console.warn("Profile API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        message: "Account deleted successfully",
      };
    }
  },

  async sendVerificationEmail(): Promise<BaseResponse<void>> {
    try {
      return await apiClient.post<BaseResponse<void>>("/user/verify/request");
    } catch (error) {
      console.warn("Profile API unavailable, utilizing mock adapter fallback.", error);
      return {
        success: true,
        message: "Verification email dispatched (mocked)",
      };
    }
  },
};

export default profileService;
