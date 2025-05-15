// generationCompletedModal.tsx

"use client";

import { FC } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Props for the Generation Completed Modal
interface GenerationCompletedModalProps {
  isOpen: boolean;
  completionImagePath: string;
  onClose: () => void;
}

const GenerationCompletedModal: FC<GenerationCompletedModalProps> = ({
  isOpen,
  onClose,
  completionImagePath,
}) => {
  const router = useRouter(); // Using  useRouter for navigation

  if (!isOpen) return null;
  const handleProceedToResults = () => {
    // Navigate to the Analytics History page
    const basePath = window.location.pathname.includes("/admin/")
      ? "/admin/generate-analytics/PredictionResults"
      : "/merchant/generate-analytics/PredictionResults";
    router.push(basePath);
    onClose(); // Close the modal after redirection
  };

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

        {/* Success Image */}
        <Image
          src={completionImagePath} // Adjust path as needed
          alt="Success Check"
          width={128}
          height={128}
          className="mx-auto mb-4"
        />

        {/* Success Message */}
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Data Analysis and Insight Generation Complete
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Your AI predictions are ready.
        </p>
        <p className="text-sm text-gray-600 mb-4">
          Click the "Proceed to View Results" button to access the detailed
          insights.
        </p>

        {/* Proceed Button */}
        <button
          onClick={handleProceedToResults} // Navigate to the analytics History page
          className="bg-primary  text-white text-sm py-2 px-12 rounded-md hover:bg-green-700 transition duration-300"
        >
          Proceed to View Results
        </button>
      </div>
    </div>
  );
};

export default GenerationCompletedModal;
