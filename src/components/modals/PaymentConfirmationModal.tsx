import React from "react";
import Modal from "./modal";
import { FaMoneyBillWave } from "react-icons/fa";
import Spinner from "../spinner";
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
      <div className="size-16 mb-4 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
        <FaMoneyBillWave className="text-primary text-2xl" />
      </div>
      <h2 className="text-2xl font-bold">Confirm Payment</h2>

      {/* Amount Display */}
      <div className="my-6 mx-auto">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-sm">Total Amount</span>
            <Tooltip
              title="This amount includes all applicable charges from when the order was created"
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
      <p className="text-gray-600 text-sm mb-6">
        Please confirm that you want to proceed with this payment
      </p>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-5">
        <button
          onClick={onClose}
          disabled={loading}
          className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 font-medium transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={loading}
          className="flex-1 px-4 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 font-medium transition-colors disabled:opacity-50 flex items-center justify-center"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Spinner size="size-4" />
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
