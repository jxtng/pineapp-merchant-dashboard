import Image from "next/image";
import { useState } from "react";
import Spinner from "../spinner";
import { stIcons } from "@/src/assets/icons";
import toast from "react-hot-toast";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import { uploadImageToCloudinary } from "@/src/utils/form.util";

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
    event: React.ChangeEvent<HTMLInputElement>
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
      className={`relative w-max cursor-pointer block hover:opacity-90 transition-opacity ${
        isDisabled ? "opacity-50 pointer-events-none" : ""
      }`}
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
        <div
          className="flex items-center justify-center"
          style={{ width: `${width}px`, height: `${height}px` }}
        >
          <Spinner />
        </div>
      ) : (
        <div
          className={`relative overflow-hidden ${
            variant === "green"
              ? "bg-[#D6ECE352] border-[0.5px] rounded-[0.625rem] border-neutral-800/50"
              : ""
          } ${className}`}
          style={{ width: `${width}px`, height: `${height}px` }}
        >
          {displayedImage ? (
            <Image
              src={displayedImage}
              fill={true}
              alt="Uploaded Icon"
              className="hover:opacity-90 transition-opacity h-auto object-contain"
            />
          ) : (
            variant === "green" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center hover:opacity-90 transition-opacity">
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
