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
      <div className="mb-6 text-center space-y-6 px-6 py-4">
        <div className="mx-auto size-20 mb-10 rounded-full bg-mid-green flex items-center justify-center">
          <FaCheck className="text-white text-3xl" />
        </div>
        <p>{message}</p>
        <p>Please click the button below to complete your payment:</p>
        <PrimaryButton
          onClick={() => window.open(paymentUrl, "_blank")}
          variant="mid-green"
          className="w-fit"
        >
          Complete Payment
        </PrimaryButton>
      </div>

      <p className="text-sm text-gray-600 border-t text-center px-6 py-4">
        {successMessage}
      </p>
    </Modal>
  );
};
