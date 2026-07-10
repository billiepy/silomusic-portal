export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: Session;
}

export interface BaseResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}
