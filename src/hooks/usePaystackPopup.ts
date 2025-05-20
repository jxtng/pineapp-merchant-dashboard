import PaystackPop from "@paystack/inline-js";
import { toast } from "react-hot-toast";

export type PaystackPopupOptions = {
  onSuccess?: (transaction: { reference: string }) => void;
  onCancel?: () => void;
  onError?: (error: { message?: string }) => void;
  onLoad?: () => void;
};

export function usePaystackPopup() {
  return (accessCode: string, options?: PaystackPopupOptions) => {
    if (!accessCode) {
      toast.error("No access code provided for payment.");
      return;
    }
    const popup = new PaystackPop();
    // @ts-expect-error: The types do not yet support callbacks as the second argument, but the runtime does
    popup.resumeTransaction(accessCode, {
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
    } as any);
  };
}
