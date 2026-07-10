import apiClient from "@/lib/apiClient";
import { BaseResponse } from "@/types/auth";
import { UserProfile } from "@/types/user";

export const userService = {
  async getProfile(): Promise<BaseResponse<UserProfile>> {
    return apiClient.get<BaseResponse<UserProfile>>("/user/profile");
  },

  async updateProfile(data: Partial<UserProfile>): Promise<BaseResponse<UserProfile>> {
    return apiClient.put<BaseResponse<UserProfile>>("/user/profile", data);
  },
};

export default userService;
