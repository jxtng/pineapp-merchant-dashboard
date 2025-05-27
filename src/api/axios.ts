import axios, { AxiosError, AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { notify } from "@/src/utils/function";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

// Helper function to get cookie domain
const getCookieDomain = () => {
  if (typeof window === "undefined") return "";
  const isLocalhost = window.location.hostname === "localhost";
  return isLocalhost ? "localhost" : ".pinebusinessgrow.com";
};

// Track if we're already handled the token expiration per session
let hasHandledTokenExpiration = false;

// Reset the flag when a new session starts (when token is set)
const resetExpirationFlag = () => {
  hasHandledTokenExpiration = false;
};

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error: AxiosError) => {
    const response = error?.response;

    // Handle 401 Unauthorized errors
    if (
      response?.status === 401 &&
      response?.data &&
      typeof response.data === "object"
    ) {
      const data = response.data as { message?: string; code?: number };

      // Only handle token expiration if we actually have a token stored
      const currentToken = Cookies.get("token");

      if (
        (data.message === "Invalid token!" || data.code === 401) &&
        !hasHandledTokenExpiration &&
        currentToken && // Only handle if user actually has a token
        currentToken !== "null" &&
        currentToken !== "undefined"
      ) {
        // Set flag to true to ensure we only handle expiration once
        hasHandledTokenExpiration = true;

        // Clear auth cookie with proper domain
        Cookies.remove("token", {
          path: "/",
          domain: getCookieDomain(),
        });

        // Clear auth from localStorage
        if (typeof window !== "undefined") {
          window.localStorage.removeItem("auth");
        }

        // Show notification only once and only if we're not on auth-related pages
        const currentPath = window.location.pathname;
        const isAuthPage =
          currentPath.startsWith("/sign-in") ||
          currentPath.startsWith("/register") ||
          currentPath.startsWith("/setup") ||
          currentPath.startsWith("/verify") ||
          currentPath.startsWith("/forgot-password");

        if (!isAuthPage) {
          notify("Session has expired. Please log in again.", {
            type: "error",
          });
        }

        // Redirect to login only if not already on an auth page
        if (!isAuthPage && typeof window !== "undefined") {
          window.location.href = "/sign-in";
        }
      }
    }

    throw error?.response?.data ?? error?.message;
  }
);

api.interceptors.request.use(async (req) => {
  const authorization = req.headers["Authorization"];

  if (
    authorization === undefined ||
    authorization === "Bearer null" ||
    authorization === "Bearer undefined" ||
    authorization === "null"
  ) {
    const token = Cookies.get("token");
    if (token && token !== "null" && token !== "undefined") {
      req.headers["Authorization"] = `Bearer ${token}`;
      // Reset expiration flag when a valid token is being used
      resetExpirationFlag();
    }
  }

  return req;
});

// Export the reset function for use in auth flows
export { resetExpirationFlag };

export default api;
