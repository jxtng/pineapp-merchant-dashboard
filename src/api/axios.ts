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

// Track if we're already handling a token expiration
let isHandlingTokenExpiration = false;
// Track when we last showed the expiration toast
let lastToastTime = 0;
const TOAST_COOLDOWN = 10000; // 10 seconds cool down between toasts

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

      if (
        (data.message === "Invalid token!" || data.code === 401) &&
        !isHandlingTokenExpiration
      ) {
        isHandlingTokenExpiration = true;

        // Clear auth cookie with proper domain
        Cookies.remove("token", {
          path: "/",
          domain: getCookieDomain(),
        });

        // Clear auth from localStorage
        if (typeof window !== "undefined") {
          window.localStorage.removeItem("auth");
        }

        // Show notification only if enough time has passed since the last one
        const now = Date.now();
        if (now - lastToastTime > TOAST_COOLDOWN) {
          notify("Your session has expired. Please log in again.", {
            type: "error",
          });
          lastToastTime = now;
        }

        // Redirect to login page
        if (
          typeof window !== "undefined" &&
          window.location.pathname !== "/sign-in"
        ) {
          window.location.href = "/sign-in";
        }

        // Reset the flag after a delay
        setTimeout(() => {
          isHandlingTokenExpiration = false;
        }, 1000);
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
    "null"
  ) {
    const token = Cookies.get("token");
    req.headers["Authorization"] = `Bearer ${token}`;
  }

  return req;
});

export default api;
