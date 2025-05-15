import React from "react";
import Modal from "./modal";
import { FaMoneyBillWave } from "react-icons/fa";
import { PrimaryButton } from "../button/button";
import Spinner from "../spinner";

interface PaymentConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  amount?: number;
  loading?: boolean;
}

export const PaymentConfirmationModal: React.FC<
  PaymentConfirmationModalProps
> = ({ isOpen, onClose, onConfirm, amount, loading = false }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-6">
        <div className="mb-6 text-center">
          <div className="mx-auto size-20 mb-4 rounded-full bg-green/10 flex items-center justify-center">
            <FaMoneyBillWave className="text-primary text-3xl" />
          </div>
          <h3 className="text-lg font-medium mb-4">Confirm Payment</h3>
          <p className="text-gray-600 mb-4">
            Are you sure you want to proceed with the payment of{" "}
            <span className="font-bold">₦{amount}</span>?
          </p>
          <div className="flex justify-end gap-4 mt-8">
            <PrimaryButton
              variant="transparent"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
              disabled={loading}
            >
              Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={onConfirm}
              disabled={loading}
              variant="green"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Spinner size="size-4" />
                  Processing...
                </span>
              ) : (
                "Confirm"
              )}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </Modal>
  );
};
