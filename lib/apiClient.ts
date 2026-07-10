// Centralized API client for SiloMusic Developer Portal
// Supports: Authorization header, automatic token refresh, request/response interceptors, global error handling
// Fully compatible with Cloudflare Pages (uses standard Fetch API)

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.silomusic.com";

interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
  params?: Record<string, string>;
}

interface QueuedRequest {
  resolve: (value: any) => void;
  reject: (reason: any) => void;
  url: string;
  options: RequestOptions;
}

class ApiClient {
  private isRefreshing = false;
  private refreshQueue: QueuedRequest[] = [];

  private getTokens() {
    if (typeof window === "undefined") return { accessToken: null, refreshToken: null };
    const accessToken = localStorage.getItem("silomusic_access_token");
    const refreshToken = localStorage.getItem("silomusic_refresh_token");
    return { accessToken, refreshToken };
  }

  private setTokens(accessToken: string, refreshToken: string) {
    if (typeof window === "undefined") return;
    localStorage.setItem("silomusic_access_token", accessToken);
    localStorage.setItem("silomusic_refresh_token", refreshToken);
  }

  private clearTokens() {
    if (typeof window === "undefined") return;
    localStorage.removeItem("silomusic_access_token");
    localStorage.removeItem("silomusic_refresh_token");
    localStorage.removeItem("silomusic_user");
  }

  // Request Interceptor: modifies headers, appends query params, and adds Auth token
  private async interceptRequest(url: string, options: RequestOptions): Promise<{ url: string; options: RequestOptions }> {
    const { accessToken } = this.getTokens();
    const headers = { ...options.headers };

    // Default to JSON content type
    if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }

    // Add Authorization header
    if (accessToken) {
      headers["Authorization"] = `Bearer ${accessToken}`;
    }

    options.headers = headers;

    // Append query parameters
    let fullUrl = url.startsWith("http") ? url : `${API_BASE_URL}${url}`;
    if (options.params) {
      const searchParams = new URLSearchParams(options.params);
      fullUrl = `${fullUrl}?${searchParams.toString()}`;
    }

    return { url: fullUrl, options };
  }

  // Response Interceptor & Error Handling
  private async interceptResponse(response: Response, url: string, options: RequestOptions): Promise<any> {
    const contentType = response.headers.get("content-type");
    let data: any = null;

    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      // Automatic Token Refresh on 401 Unauthorized
      if (response.status === 401 && !url.includes("/auth/refresh") && !url.includes("/auth/login")) {
        try {
          const newAccessToken = await this.handleTokenRefresh();
          
          // Retry the original request with the new access token
          if (newAccessToken) {
            const updatedOptions = {
              ...options,
              headers: {
                ...options.headers,
                Authorization: `Bearer ${newAccessToken}`,
              },
            };
            return this.request(url, updatedOptions);
          }
        } catch (refreshError) {
          this.clearTokens();
          if (typeof window !== "undefined") {
            window.location.href = `/session-expired?redirect=${encodeURIComponent(window.location.pathname)}`;
          }
          return Promise.reject(refreshError);
        }
      }

      // Global error handling: formats standard error objects
      const errorMessage = data?.message || data?.error || `HTTP error! status: ${response.status}`;
      const error = new Error(errorMessage) as any;
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  }

  // Handles token refresh and queued requests
  private async handleTokenRefresh(): Promise<string | null> {
    if (this.isRefreshing) {
      return new Promise((resolve, reject) => {
        this.refreshQueue.push({
          resolve,
          reject,
          url: "", // Not used for queued requests retry, just returning token
          options: {},
        });
      });
    }

    this.isRefreshing = true;
    const { refreshToken } = this.getTokens();

    if (!refreshToken) {
      this.isRefreshing = false;
      throw new Error("No refresh token available");
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error("Refresh token expired");
      }

      const result = await response.json();
      const { accessToken: newAccessToken, refreshToken: newRefreshToken } = result.data || result;

      if (!newAccessToken) {
        throw new Error("Invalid token refresh response");
      }

      this.setTokens(newAccessToken, newRefreshToken || refreshToken);

      // Resolve all pending requests in queue
      this.refreshQueue.forEach((queued) => queued.resolve(newAccessToken));
      this.refreshQueue = [];
      this.isRefreshing = false;

      return newAccessToken;
    } catch (error) {
      this.refreshQueue.forEach((queued) => queued.reject(error));
      this.refreshQueue = [];
      this.isRefreshing = false;
      this.clearTokens();
      throw error;
    }
  }

  public async request(url: string, options: RequestOptions = {}): Promise<any> {
    const { url: interceptedUrl, options: interceptedOptions } = await this.interceptRequest(url, options);

    try {
      const response = await fetch(interceptedUrl, interceptedOptions);
      return await this.interceptResponse(response, url, interceptedOptions);
    } catch (error) {
      throw error;
    }
  }

  public async get<T = any>(url: string, options?: Omit<RequestOptions, "method">): Promise<T> {
    return this.request(url, { ...options, method: "GET" });
  }

  public async post<T = any>(url: string, body?: any, options?: Omit<RequestOptions, "method" | "body">): Promise<T> {
    return this.request(url, {
      ...options,
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  }

  public async put<T = any>(url: string, body?: any, options?: Omit<RequestOptions, "method" | "body">): Promise<T> {
    return this.request(url, {
      ...options,
      method: "PUT",
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  }

  public async patch<T = any>(url: string, body?: any, options?: Omit<RequestOptions, "method" | "body">): Promise<T> {
    return this.request(url, {
      ...options,
      method: "PATCH",
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  }

  public async delete<T = any>(url: string, options?: Omit<RequestOptions, "method">): Promise<T> {
    return this.request(url, { ...options, method: "DELETE" });
  }
}

export const apiClient = new ApiClient();
export default apiClient;
