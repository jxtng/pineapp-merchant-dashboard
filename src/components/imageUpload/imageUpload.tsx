import Image from "next/image";
import { useState } from "react";
import Spinner from "../spinner";
import { stIcons } from "@/src/assets/icons";
import toast from "react-hot-toast";
import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";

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

const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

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
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET as string);
        formData.append("cloud_name", CLOUDINARY_CLOUD_NAME as string);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );
        const res = await response.json();

        const imageUrl = res.secure_url ? `${res.secure_url}?q=100` : null;
        const publicId = res.public_id;

        if (onBase64Change && imageUrl && publicId) {
          onBase64Change(imageUrl, publicId);
        }
      } catch (error) {
        console.error("Error uploading image to Cloudinary: ", error);
        toast.error("Error uploading image. Please try again later.");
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
