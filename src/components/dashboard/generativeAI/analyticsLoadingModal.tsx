"use client";

import { FC } from "react";
import Image from "next/image";

// Props to control modal visibility
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  iconPath: string; // Path to the image icon
}

const Modal: FC<ModalProps> = ({ isOpen, onClose, iconPath }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-md p-6 w-150 text-center relative">
        {/* Close button */}
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Image Icon */}
        <Image
          src={iconPath}
          alt="Loading Icon"
          width={128}
          height={128}
          className="mx-auto mb-4"
        />

        {/* Modal Content */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Analyzing data and generating insights...
        </h3>
        <p className="text-sm text-gray-600">This may take up to 1-2 minutes.</p>
        <p className="text-sm text-gray-600 mt-2">
          AI uses predictive modeling to identify growth opportunities.
        </p>
        <p className="text-sm text-gray-600">
          Risk assessments are based on industry benchmarks.
        </p>
      </div>
    </div>
  );
};

export default Modal;
