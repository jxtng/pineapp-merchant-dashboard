import { useState } from "react";
import { FiCopy, FiX } from "react-icons/fi";
import Image from "next/image"; // Import Next.js Image
import successCheckImage from "@/src/assets/successCheckImage.png";
import { notify } from "@/src/utils/function";

type Props = {};

export default function StaffLoginURL({}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);
  const URL = "https://pinebusinessgrow.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(URL);
    setIsCopyModalOpen(true);
    notify("Link copied to clipboard!", { type: "success" });
  };

  return (
    <div className="">
      <button
        className="bg-[#008B4D] text-white pt-[20px] pb-[20px] pr-[50px] pl-[50px] text-[16px] rounded-[10px]"
        onClick={() => setIsModalOpen(true)}
      >
        Generate a URL for the mobile App Staff Login
      </button>
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-md rounded-lg p-6 shadow-lg relative text-center">
            <button
              type="button"
              title="Close Modal"
              className="absolute top-4 right-4 text-[#008B4D] bg-gray-100 hover:bg-gray-200 rounded-full p-2 shadow"
              onClick={() => setIsModalOpen(false)}
            >
              <FiX className="text-xl" />
            </button>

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
            <p className="text-[#008B4D] font-bold text-lg mb-2">{URL}</p>
            <p className="text-gray-600 text-sm mb-6 text-center">
              The URL has been generated. Copy and share it with the mobile app
              staff to grant them access to the business via the app.
            </p>
            <button
              className="flex items-center justify-center gap-2 mx-auto border border-[#008B4D] text-[#008B4D] bg-white py-2 px-8 rounded font-bold shadow"
              onClick={handleCopy}
            >
              <span
                className="bg-[#008B4D] text-white rounded-full p-2 flex items-center justify-center"
                style={{ width: "24px", height: "24px" }}
              >
                <FiCopy className="text-sm" />
              </span>
              Copy URL
            </button>
          </div>
        </div>
      )}
      {isCopyModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-sm rounded-lg p-6 shadow-lg text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-[#008B4D] rounded-full mx-auto mb-4">
              <FiCopy className="text-white text-2xl" />
            </div>
            <p className="text-gray-800 text-lg font-semibold mb-4">
              Link copied to clipboard!
            </p>
            <button
              className="bg-[#008B4D] text-white py-2 px-6 rounded font-bold shadow"
              onClick={() => setIsCopyModalOpen(false)}
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
