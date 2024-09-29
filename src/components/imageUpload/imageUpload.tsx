import Image from 'next/image';
import { useState } from 'react';
import Spinner from '../spinner';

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
  const [uploading, setUploading] = useState<boolean>(false);
  const [size, setSize] = useState({
    width: 300,
    height: 300,
  });
  const handleChatProfileImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        setUploading(true); // Show loader or disable button while uploading
        // Create a form data to upload the file
        const formData = new FormData();
        formData.append('file', file);
        formData.append(
          'upload_preset',
          process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string
        ); // Replace with your Cloudinary preset
        formData.append(
          'cloud_name',
          process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME as string
        ); // Replace with your Cloudinary cloud name

        // Upload the image to Cloudinary
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: 'POST',
            body: formData,
          }
        );
        const res = await response.json();
        const imageUrl = `${res.secure_url}?q=100`; // Get the uploaded image URL from Cloudinary
        setSelectedImage(imageUrl); // Set the uploaded image URL
        setSize({ width: res.width, height: res.height });
        if (onBase64Change) {
          onBase64Change(imageUrl);
        }
        setUploading(false); // Stop the loader after upload completes
      } catch (error) {
        console.error('Error uploading image to Cloudinary:', error);
        setUploading(false);
      }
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
      <label htmlFor="file-input-profile" className="cursor-pointer">
        {uploading ? (
          <Spinner />
        ) : (
          <Image
            src={displayedImage}
            width={size.width ?? 300}
            height={size?.height ?? 500}
            alt="Uploaded Icon"
            className={`${className}`}
          />
        )}
        <button className="text-black font-medium">
          <span className="underline">Change Icon</span>
        </button>
      </label>
    </div>
  );
};

export default ImageUploader;
