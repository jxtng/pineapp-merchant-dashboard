import { useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import Image from "next/image"; // Import Next.js Image
import successCheckImage from "@/src/assets/successCheckImage.png"

type Props = {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
};

export default function SubscribeModal({
  isOpen,
  onClose,
  companyName,
}: Props) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-lg p-6 shadow-lg relative text-center">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-[#008B4D] bg-gray-100 hover:bg-gray-200 rounded-full p-2 shadow"
          onClick={onClose}
        >
          <FiX className="text-xl" />
        </button>

        {/* Success Icon */}
        {/* <div className="flex items-center justify-center w-12 h-12 bg-[#008B4D] rounded-full mx-auto mb-4">
          <FiCheck className="text-white text-2xl" />
        </div> */}
         <div
              className="mx-auto mb-4"
              style={{
                width: "268.77px",
                height: "215.54px",
                borderRadius: "1px 0px 0px 0px",
                overflow: "hidden",
              }}
            >
              <Image
                src={successCheckImage}
                alt="URL Generation"
                layout="responsive" 
                width={268.77} 
                height={215.54} 
                className="rounded-tl-[1px]" 
              />
            </div>

        {/* Success Message */}
        <p className="text-[#18273B] font-bold text-lg mb-8">
          Subscription successful!
        </p>

        {/* Country Name with Logistics */}
        <p className="text-gray-600 text-sm text-[#008B4D]">
          Contact {companyName} Logistics!
        </p>
      </div>
    </div>
  );
}

// Usage Example
type ParentProps = {};

export function ParentComponent({}: ParentProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {/* Trigger Button */}
      <button
        className="bg-[#008B4D] text-white py-2 px-4 rounded"
        onClick={handleOpenModal}
      >
        Open Subscription Modal
      </button>

      {/* Subscribe Modal */}
      <SubscribeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        companyName="Nigeria" // Pass the country name here
      />
    </div>
  );
}
