import Image from "next/image";
import { useEffect, useState } from "react";
import Spinner from "../spinner";
import { stIcons } from "@/src/assets/icons";
import toast from "react-hot-toast";

interface ImageUploaderProps {
  apiImage?: string;
  className?: string;
  defaultIcon?: string;
  onBase64Change?: (base64String: string) => void;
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
  defaultIcon,
  onBase64Change,
  className,
  variant = "black",
  placeholderText = "Select Icon here",
  width = 300,
  height = 300,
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

        if (onBase64Change && imageUrl) {
          onBase64Change(imageUrl);
        }
      } catch (error) {
        console.error("Error uploading image to Cloudinary: ", error);
        toast.error("Error uploading image. Please try again.");
      } finally {
        setUploading(false);
      }
    }
  };

  // useEffect to display selectedImage as it changes
  useEffect(() => {
    console.log("selectedImage", selectedImage);
  }, [selectedImage]);

  const displayedImage = selectedImage || apiImage || defaultIcon;

  return (
    <div className="relative w-max h-auto text-center">
      <input
        type="file"
        accept="image/*"
        id={id}
        className="hidden"
        onChange={handleImageChange}
        disabled={isDisabled}
      />
      <label htmlFor={id} className="cursor-pointer block">
        <div
          className={`relative overflow-hidden rounded-[0.625rem] ${
            variant == "green"
              ? "bg-[#D6ECE352] border-[0.5px] border-black/50"
              : "bg-black/10"
          } ${className}`}
          style={{ width: `${width}px`, height: `${height}px` }}
        >
          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <Spinner />
            </div>
          )}
          {displayedImage && !uploading ? (
            <Image
              src={displayedImage}
              layout="fill"
              objectFit="cover"
              alt="Uploaded Icon"
            />
          ) : (
            !uploading && (
              <div className="absolute inset-0 flex flex-col items-center">
                {variant === "green" ? (
                  <>
                    <div className="flex-1 flex items-center justify-center">
                      {stIcons["upLoad"]()}
                    </div>
                    <span className="text-green">{placeholderText}</span>
                  </>
                ) : null}
              </div>
            )
          )}
        </div>

        {variant !== "green" && (
          <button
            type="button"
            className="mt-4 text-black text-sm"
            onClick={() => document.getElementById(id)?.click()}
          >
            <span className="underline hover:no-underline">Change Image</span>
          </button>
        )}
      </label>
    </div>
  );
};

export default ImageUploader;
