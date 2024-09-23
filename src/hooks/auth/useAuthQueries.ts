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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSetAtom } from "jotai";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { getDecodedJwtToken } from "./useDecodedJwtToken";

const useAuthQueries = () => {
  const queryClient = useQueryClient();
  const setAuth = useSetAtom(authAtom);
  const router = useRouter();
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
  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginPayload): Promise<LoginResponse> => {
      return api.post(APIEndpoints.auth.LOGIN, credentials);
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      Cookies.set("token", data.data.token);
      const decodedToken: any = getDecodedJwtToken(data.data.token);
      console.log({ decodedToken });
      setAuth({ ...decodedToken, isAuthenticated: true });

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
      ...rest
    }: {
      phone_number: string;
      otp: string;
    }): Promise<{ message: string }> => {
      return api.post(`${APIEndpoints.auth.VERIFY}/${phone_number}`, rest);
    },
    onError: (error) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message, { type: "success" });
      router.push("/sign-in");
    },
  });
  const logoutMutation = useMutation({
    mutationFn: () => {
      return api.get(APIEndpoints.auth.LOGOUT);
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
    },
  });



   const getCac = useMutation({
     mutationFn: async (cac: string) => {
       const response = await api.get(
         APIEndpoints.auth.CAC_VERIFICATION(cac),

       );
       return response.data;
     },
     onError: (error: any) => {
       notify(error.message, { type: "error" });
     },

   });

   const getTin = useMutation({
     mutationFn: async (tin: string) => {
       const response = await api.get(APIEndpoints.auth.TIN_VERIFICATION(tin));
       return response.data;
     },
     onError: (error: any) => {
       notify(error.message, { type: "error" });
     },
   });


  return {
    getTin,
    getCac,
    registerMutation,
    loginMutation,
    verifyMutation,
    logoutMutation,
    onBoardingMutation,
  };
};

export default useAuthQueries;
function getRedirectUrl(type: string, staff_role?: string): string {
  if (type === "user") {
    return "/onBoarding";
  } else if (type === "merchant") {
    return "/merchant";
  } else if (type === "staff" && staff_role === "admin") {
    return "/admin";
  } else if (type === "super") {
    return "/home";
  } else {
    return "/";
  }
}
