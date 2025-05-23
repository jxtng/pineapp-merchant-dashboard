import axios, { AxiosError, AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { notify } from "@/src/utils/function";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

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

      if (data.message === "Invalid token!" || data.code === 401) {
        // Clear auth cookie
        Cookies.remove("token");

        // Show notification
        notify("Your session has expired. Please log in again.", {
          type: "error",
        });

        // Redirect to login page
        if (typeof window !== "undefined") {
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
    "null"
  ) {
    const token = Cookies.get("token");
    req.headers["Authorization"] = `Bearer ${token}`;
  }

  return req;
});

export default api;
