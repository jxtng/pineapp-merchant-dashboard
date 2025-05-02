import Modal from "./modal";
import { PrimaryButton } from "../button/button";
import { FaCheck } from "react-icons/fa6";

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
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="mb-6 text-center">
          <div className="mx-auto size-20 mb-4 rounded-full bg-green/10 flex items-center justify-center">
            <FaCheck className="text-green text-3xl" />
          </div>
          <p className="mb-3">{message}</p>
          <p className="mb-4">
            Please click the button below to complete your payment:
          </p>
          <PrimaryButton
            onClick={() => window.open(paymentUrl, "_blank")}
            variant="green"
            className="mt-6 mb-4"
          >
            Complete Payment
          </PrimaryButton>
          <p className="text-sm text-gray-600">{successMessage}</p>
        </div>
      </div>
    </Modal>
  );
};
