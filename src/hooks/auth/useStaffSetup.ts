import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { notify } from "@/src/utils/function";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

interface StaffSetupPayload {
  source: string;
  token: string;
  password: string;
}

interface StaffSetupResponse {
  message: string;
  success: boolean;
}

const useStaffSetup = () => {
  const router = useRouter();

  const completeStaffSetup = useMutation({
    mutationFn: async (
      credentials: StaffSetupPayload
    ): Promise<StaffSetupResponse> => {
      return api.post(APIEndpoints.merchantStaff.COMPLETE_SETUP, credentials);
    },
    onError: (error: any) => {
      notify(error.message || "Failed to complete setup", { type: "error" });
    },
    onSuccess: (data) => {
      notify(data.message || "Setup completed successfully", {
        type: "success",
      });
    },
  });

  return {
    completeStaffSetup,
  };
};

export default useStaffSetup;
