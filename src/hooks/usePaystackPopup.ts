import { toast } from "react-hot-toast";
import { useEffect, useRef } from "react";

export type PaystackPopupOptions = {
  onSuccess?: (transaction: { reference: string }) => void;
  onCancel?: () => void;
  onError?: (error: { message?: string }) => void;
  onLoad?: () => void;
};

export function usePaystackPopup() {
  const paystackRef = useRef<any>(null);

  useEffect(() => {
    // Only initialize Paystack on the client side
    if (typeof window !== "undefined") {
      import("@paystack/inline-js").then((PaystackPop) => {
        paystackRef.current = new PaystackPop.default();
      });
    }
  }, []);

  return (accessCode: string, options?: PaystackPopupOptions) => {
    if (!accessCode) {
      toast.error("No access code provided for payment.");
      return;
    }

    if (!paystackRef.current) {
      toast.error("Payment system not initialized.");
      return;
    }

    paystackRef.current.resumeTransaction(accessCode, {
      onSuccess: (transaction: { reference: string }) => {
        toast.success("Payment successful! Ref: " + transaction.reference);
        options?.onSuccess?.(transaction);
      },
      onCancel: () => {
        toast("Payment window closed.");
        options?.onCancel?.();
      },
      onError: (error: { message?: string }) => {
        toast.error(error?.message || "Payment failed");
        options?.onError?.(error);
      },
      onLoad: () => {
        toast("Payment popup loaded.");
        options?.onLoad?.();
      },
    });
  };
}
