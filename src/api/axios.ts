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

// Track if we're already handled the token expiration
let hasHandledTokenExpiration = false;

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
        !hasHandledTokenExpiration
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

        // redirect to sign-in page
        window.location.href = "/sign-in";

        // Show notification only once
        notify("Session has expired. Please log in again.", {
          type: "error",
        });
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
