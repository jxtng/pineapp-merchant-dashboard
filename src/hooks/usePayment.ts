import { useMutation } from "@tanstack/react-query";
import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import toast from "react-hot-toast";

interface PaymentPayload {
  amount: number;
  type: "ORDER" | "FUND_WALLET" | "TAX" | "RESERVATION" | "SERVICE_REQUEST";
  order_id?: string;
  reservation_id?: string;
  tax_id?: string;
  request_id?: string;
}

const VALID_PAYMENT_TYPES = [
  "ORDER",
  "FUND_WALLET",
  "TAX",
  "RESERVATION",
  "SERVICE_REQUEST",
] as const;

export const usePayment = () => {
  return useMutation({
    mutationFn: async (payload: PaymentPayload) => {
      // Validate payment type
      if (!VALID_PAYMENT_TYPES.includes(payload.type)) {
        throw new Error("This payment type is coming soon");
      }

      // Validate required IDs based on payment type
      if (payload.type === "ORDER" && !payload.order_id) {
        throw new Error("Order ID is required for order payments");
      }
      if (payload.type === "RESERVATION" && !payload.reservation_id) {
        throw new Error("Reservation ID is required for reservation payments");
      }
      if (payload.type === "TAX" && !payload.tax_id) {
        throw new Error("Tax ID is required for tax payments");
      }
      if (payload.type === "SERVICE_REQUEST" && !payload.request_id) {
        throw new Error(
          "Service Request ID is required for service request payments"
        );
      }

      try {
        const response = await api.post(APIEndpoints.payments.PROCESS_PAYMENT, {
          ...payload,
          callback_url: window.location.href, // Users should be redirected to the page that initiated the payment after payment
        });
        return response.data;
      } catch (error: any) {
        // Handle API error responses
        throw new Error(error.response?.data?.message || error.message);
      }
    },
    onSuccess(response) {
      const paymentLink = response?.paymentInfo?.data?.link;
      if (!paymentLink) return;

      toast.success(
        "Payment initiated successfully. Redirecting to payment gateway...",
        { duration: Infinity }
      );

      // Redirect to the payment URL using windows.location.href directly after 1 second. The user will be redirected back after payment
      setTimeout(() => (window.location.href = paymentLink), 1000);
    },
    onError(error) {
      toast.error(error?.message || "Payment failed");
    },
  });
};
