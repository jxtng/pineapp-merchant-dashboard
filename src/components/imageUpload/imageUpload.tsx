import { convertImageToBase64 } from "@/src/utils/function";
import Image from "next/image";
import { useState } from "react";

interface ImageUploaderProps {
  apiImage: string;
  className: string;
  defaultIcon: string;

  onBase64Change?: (base64String: string) => void;
}

const ImageUploader = ({
  apiImage,
  defaultIcon,
  onBase64Change,
  className,
}: ImageUploaderProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleChatProfileImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      try {
        const base64String = await convertImageToBase64(file);
        setSelectedImage(base64String);
        if (onBase64Change) {
          onBase64Change(base64String);
        }
      } catch (error) {
        console.error("Error converting image to base64:", error);
      }
    }
  };

  const triggerFileInput = (id: string) => {
    const inputElement = document.getElementById(id) as HTMLInputElement;
    if (inputElement) {
      inputElement.click();
    }
  };

  const displayedImage = selectedImage || apiImage || defaultIcon;

  return (
    <div className="w-max relative h-auto text-center">
      <input
        type="file"
        accept="image/*"
        id="file-input-profile"
        className="hidden"
        onChange={handleChatProfileImageChange}
      />
      <div
        onClick={() => triggerFileInput("file-input-profile")}
        className="cursor-pointer"
      >
        <Image
          src={displayedImage}
          width={0}
          height={0}
          alt="Uploaded Icon"
          className={`${className}`}
        />
        <button className="text-black font-medium">
          <span className="underline">Change Icon</span>
        </button>
      </div>
    </div>
  );
};

export default ImageUploader;
