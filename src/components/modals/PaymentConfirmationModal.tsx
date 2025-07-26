import React from "react";
import Modal from "./modal";
import { FaMoneyBillWave } from "react-icons/fa";
import LegacySpinner from "../spinner";
import { Tooltip } from "@mui/material";
import { FiInfo } from "react-icons/fi";

interface PaymentConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  amount?: number;
  loading?: boolean;
}

export const PaymentConfirmationModal: React.FC<
  PaymentConfirmationModalProps
> = ({ isOpen, onClose, onConfirm, amount = 0, loading = false }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm">
        <FaMoneyBillWave className="text-2xl text-primary" />
      </div>
      <h2 className="text-2xl font-bold">Confirm Payment</h2>

      {/* Amount Display */}
      <div className="mx-auto my-6">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Total Amount</span>
            <Tooltip
              title="A service fee will be added when processing payment"
              arrow
              placement="top"
            >
              <span className="cursor-help">
                <FiInfo className="text-gray-400 hover:text-gray-600" />
              </span>
            </Tooltip>
          </div>
        </div>
        <div className="text-3xl font-bold text-gray-900">
          ₦{amount.toLocaleString()}
        </div>
      </div>

      {/* Confirmation Text */}
      <p className="mb-6 text-sm text-gray-600">
        Please confirm that you want to proceed with this payment
      </p>

      {/* Action Buttons */}
      <div className="mb-5 flex gap-3">
        <button
          onClick={onClose}
          disabled={loading}
          className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className="flex flex-1 items-center justify-center rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <LegacySpinner size="size-4" />
              <span>Processing...</span>
            </span>
          ) : (
            "Confirm Payment"
          )}
        </button>
      </div>
    </Modal>
  );
};
