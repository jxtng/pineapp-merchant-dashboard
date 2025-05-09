import Modal from "./modal";
import { PrimaryButton } from "../button/button";
import { FaCheck } from "react-icons/fa6";
import { SlRefresh } from "react-icons/sl";
import { useState } from "react";
import { BsCopy } from "react-icons/bs";
import { notify } from "@/src/utils/function";

interface SuccessfulPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  paymentUrl: string;
  message?: string;
  successMessage?: string;
}

export const SuccessfulPaymentModal: React.FC<SuccessfulPaymentModalProps> = ({
  isOpen,
  onClose,
  paymentUrl,
  message = "Your payment has been initiated successfully.",
  successMessage = "After completing your payment, please return to this page and refresh to see your updated status.",
}) => {
  const [spinning, setSpinning] = useState(false);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="mb-6 text-center space-y-6 px-6 py-4">
        <div className="mx-auto size-20 mb-10 rounded-full bg-primary flex items-center justify-center">
          <FaCheck className="text-white text-3xl" />
        </div>
        <p>{message}</p>
        <p>Please click the button below to complete your payment:</p>
        <PrimaryButton
          onClick={() => window.open(paymentUrl, "_blank")}
          variant="mid-green"
          className="w-fit"
        >
          Proceed to Payment
        </PrimaryButton>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            If the button does not work, click the link below to access the
            payment page:
          </p>

          <div className="flex items-center gap-2 justify-center">
            <a
              href={paymentUrl}
              target="_blank"
              className="text-sm text-gray-600 font-bold"
            >
              {paymentUrl}
            </a>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(paymentUrl);
                notify("Payment URL copied to clipboard", { type: "success" });
              }}
              className="text-gray-600 hover:text-primary"
              title="Copy to clipboard"
            >
              <BsCopy className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-600 border-t text-center px-6 py-4">
        {successMessage}

        <button
          type="button"
          className="text-sm text-primary font-bold ml-2"
          onClick={() => {
            window.location.reload();
            setSpinning(true);
          }}
        >
          <SlRefresh
            className={`inline-block mr-1 ${spinning ? "animate-spin" : ""}`}
          />
          Refresh
        </button>
      </p>
    </Modal>
  );
};
