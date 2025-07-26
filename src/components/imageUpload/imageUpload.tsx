import Image from "next/image";
import { useState } from "react";
import LegacySpinner from "../spinner";
import { stIcons } from "@/assets/icons";
import toast from "react-hot-toast";
import uploadImageIcon from "@/assets/dashboardIcons/uploadImageIcon.svg";
import { uploadImageToCloudinary } from "@/lib/form.util";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  apiImage?: string;
  className?: string;
  defaultIcon?: string;
  onBase64Change?: (base64String: string, publicId: string) => void;
  variant?: "black" | "green";
  placeholderText?: string;
  width?: number;
  height?: number;
  isDisabled?: boolean;
  id?: string;
}

const ImageUploader = ({
  apiImage,
  defaultIcon = uploadImageIcon,
  onBase64Change,
  className,
  variant = "black",
  placeholderText = "Select Icon here",
  width = 100,
  height = 100,
  isDisabled,
  id = "file-input-profile",
}: ImageUploaderProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setSelectedImage(previewUrl);

      try {
        setUploading(true);
        const { imageUrl, publicId } = await uploadImageToCloudinary(file);

        if (onBase64Change && imageUrl && publicId) {
          onBase64Change(imageUrl, publicId);
        }
      } catch (error) {
      } finally {
        setUploading(false);
      }
    }
  };

  const displayedImage = selectedImage || apiImage || defaultIcon;

  return (
    <label
      htmlFor={id}
      className={`relative block w-max cursor-pointer transition-opacity hover:opacity-90 ${
        isDisabled ? "pointer-events-none opacity-50" : ""
      }`}
      style={{ width, height }}
    >
      <input
        type="file"
        accept="image/*"
        id={id}
        className="hidden"
        onChange={handleImageChange}
        disabled={isDisabled}
      />
      {uploading ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <LegacySpinner />
        </div>
      ) : (
        <div
          className={cn(
            "relative size-full overflow-hidden",
            variant === "green" &&
              "rounded-md border border-neutral-800/50 bg-gray-400",
            className,
          )}
        >
          {displayedImage ? (
            <Image
              src={displayedImage}
              fill={true}
              alt="Uploaded Icon"
              className="h-auto object-contain transition-opacity hover:opacity-90"
            />
          ) : (
            variant === "green" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity hover:opacity-90">
                {stIcons["upLoad"]()}
                <span className="text-green">{placeholderText}</span>
              </div>
            )
          )}
        </div>
      )}
    </label>
  );
};

export default ImageUploader;
