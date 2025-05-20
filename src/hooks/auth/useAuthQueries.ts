import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import {
  LoginPayload,
  LoginResponse,
  OnBoardingResponse,
  RegisterPayload,
} from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { OnboardingFormData } from "@/src/utils/formData";
import { notify } from "@/src/utils/function";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSetAtom, useAtom } from "jotai";
import Cookies from "js-cookie";
import { usePathname, useRouter } from "next/navigation";
import { getDecodedJwtToken } from "./useDecodedJwtToken";
import {
  registerToken,
  viewAtom,
  registerEmail,
  registerNumber,
} from "@/src/store/uiAtoms";

const useAuthQueries = () => {
  const path = usePathname();
  const queryClient = useQueryClient();
  const setAuth = useSetAtom(authAtom);
  const setToken = useSetAtom(registerToken);
  const setView = useSetAtom(viewAtom);
  const [phoneNumber] = useAtom(registerNumber);
  const [email] = useAtom(registerEmail);
  const router = useRouter();

  // Add helper function to determine cookie domain
  const getCookieDomain = () => {
    const isLocalhost = window.location.hostname === "localhost";
    if (isLocalhost) {
      return "localhost";
    }
    return ".pinebusinessgrow.com"; // dot allows sharing across subdomains
  };

  const registerMutation = useMutation({
    mutationFn: async (
      credentials: RegisterPayload
    ): Promise<{ message: string }> => {
      return api.post(APIEndpoints.auth.REGISTER, credentials);
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      router.push("/verify");
    },
  });

  const resetMutation = useMutation({
    mutationFn: async (credentials: {
      password: string;
      confirmPassword: string;
      token: string;
    }): Promise<{ message: string }> => {
      return api.post(`/auth/reset`, {
        new_password: credentials?.password,
        token: credentials?.token,
      });
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      setToken("");
      router.push("/sign-in/business");
    },
  });

  const requestOTPMutation = useMutation({
    mutationFn: async (data: {
      email?: string;
      phone_number?: string;
      source?: "login" | "register";
    }) => {
      return api.post(APIEndpoints.auth.REQUEST_OTP, data);
    },
    onError: (error) => {
      notify(error.message || "Error requesting OTP", { type: "error" });
    },
  });

  interface ApiError extends Error {
    data?: {
      phone_number?: string;
      email?: string;
    };
  }
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginPayload): Promise<LoginResponse> => {
      return api.post(APIEndpoints.auth.LOGIN, credentials);
    },
    onError: async (error: ApiError) => {
      notify(error.message || "Error logging in", { type: "error" });

      if (
        error?.message?.includes("verify phone number") ||
        error?.message?.includes("verify email")
      ) {
        setToken("");
        const type = phoneNumber ? "phone_number" : "email";
        const identifier = phoneNumber || email;

        try {
          // Request OTP before redirecting
          await requestOTPMutation.mutateAsync({
            [type]: identifier,
          });
          router.push("/verify?source=login");
        } catch (otpError) {
          // If OTP request fails, we've already shown the error message
          console.error("Failed to request OTP:", otpError);
        }
      }
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });

      // Set cookie with appropriate domain
      const cookieOptions = {
        domain: getCookieDomain(),
        secure: !window.location.hostname.includes("localhost"),
        sameSite: "strict" as const,
      };

      Cookies.set("token", data.data.token, cookieOptions);

      const decodedToken: any = getDecodedJwtToken(data.data.token);

      setAuth({
        ...decodedToken,
        isAuthenticated: true,
        isOnboardingCompleted: data.data.is_onboarding_completed,
      });

      router.push(
        getRedirectUrl(
          decodedToken?.type?.toLowerCase(),
          decodedToken?.staff_role?.toLowerCase()
        )
      );
    },
  });

  const verifyMutation = useMutation({
    mutationFn: async ({
      phone_number,
      email,
      ...rest
    }: {
      phone_number?: string;
      email?: string;
      action?: string;
      otp: string;
    }): Promise<{ message: string; data: any }> => {
      if (path === "/forgot-password/admin/verify-otp") {
        rest.action = "forget_password";
      }

      // Determine which identifier to use in the URL
      const identifier = phone_number || email;
      if (!identifier) {
        throw new Error("Either phone number or email is required");
      }

      return api.post(`${APIEndpoints.auth.VERIFY}/${identifier}`, rest);
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      if (path === "/forgot-password/admin/verify-otp") {
        setToken(data?.data?.token);
        router.push("/forgot-password/admin/reset");
      } else {
        setView("success");
      }
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => {
      return api.get(APIEndpoints.auth.LOGOUT);
    },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: async (email: string): Promise<{ message: string }> => {
      return api.post(`/auth/forgot`, { email });
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      router.push("/forgot-password/admin/verify-otp");
    },
  });

  const onBoardingMutation = useMutation({
    mutationFn: async (
      credentials: OnboardingFormData
    ): Promise<OnBoardingResponse> => {
      return api.post(APIEndpoints.auth.MERCHANTS, credentials, {
        headers: {
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
      });
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
      queryClient.invalidateQueries({ queryKey: ["merchants"] });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      // Update auth state with merchant ID
      const currentAuth = JSON.parse(localStorage.getItem("auth") || "null");
      if (currentAuth) {
        const updatedAuth = {
          ...currentAuth,
          merchant: data.data.merchant._id,
        };
        localStorage.setItem("auth", JSON.stringify(updatedAuth));
        setAuth(updatedAuth);
      }
    },
  });

  const getCac = useMutation({
    mutationFn: async (cac: string) => {
      const response = await api.get(APIEndpoints.auth.CAC_VERIFICATION(cac));
      return response.data;
    },
    onError: (error: any) => {
      // fail silently
      console.error("CAC verification error:", error);
    },
  });

  const getTin = useMutation({
    mutationFn: async (tin: string) => {
      const response = await api.get(APIEndpoints.auth.TIN_VERIFICATION(tin));
      return response.data;
    },
    onError: (error: any) => {
      // fail silently
      console.error("TIN verification error:", error);
    },
  });

  return {
    getTin,
    getCac,
    registerMutation,
    forgotPasswordMutation,
    loginMutation,
    verifyMutation,
    logoutMutation,
    onBoardingMutation,
    resetMutation,
    requestOTPMutation,
  };
};

export default useAuthQueries;
function getRedirectUrl(type: string, staff_role?: string): string {
  if (type === "user") {
    return "/onBoarding";
  } else if (type === "merchant") {
    return "/merchant";
  } else if (type === "staff" && staff_role?.toLowerCase() === "admin") {
    return "/admin";
  }

  return "/";
}
