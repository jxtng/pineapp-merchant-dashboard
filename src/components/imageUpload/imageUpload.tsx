import Image from 'next/image';
import { useState } from 'react';
import Spinner from '../spinner';
import { stIcons } from '@/src/assets/icons';

interface ImageUploaderProps {
  apiImage?: string;
  className?: string;
  defaultIcon?: string;
  onBase64Change?: (base64String: string) => void;
  variant?: 'black' | 'green';
  placeholderText?: string;
  width?: number;
  height?: number;
  isDisabled?: boolean;
  id?: string;
}

const ImageUploader = ({
  apiImage,
  defaultIcon,
  onBase64Change,
  className = '',
  variant = 'black',
  placeholderText = 'Select Icon here',
  width = 300,
  height = 300,
  isDisabled,
  id = 'file-input-profile',
}: ImageUploaderProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  const handleImageChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);
        formData.append(
          'upload_preset',
          process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET as string
        );
        formData.append(
          'cloud_name',
          process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME as string
        );

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: 'POST',
            body: formData,
          }
        );
        const res = await response.json();
        const imageUrl = `${res.secure_url}?q=100`;
        setSelectedImage(imageUrl);
        if (onBase64Change) {
          onBase64Change(imageUrl);
        }
        setUploading(false);
      } catch (error) {
        console.error('Error uploading image to Cloudinary:', error);
        setUploading(false);
      }
    }
  };

  const displayedImage = selectedImage || apiImage || defaultIcon;
  console.log({ isDisabled });
  if (!displayedImage) {
    console.error("No valid image provided");
  }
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
      <label
        htmlFor={id}
        className="cursor-pointer block"
        aria-disabled={isDisabled}
      >
        {uploading ? (
          <Spinner />
        ) : (
          <div
            className={`relative overflow-hidden ${
              variant == 'green'
                ? 'bg-[#D6ECE352] border-[0.5px] rounded-[0.625rem] border-black/50'
                : 'bg-gray-800'
            } ${className}`}
            style={{ width: `${width}px`, height: `${height}px` }}
          >
            {displayedImage ? (
              <Image
                src={displayedImage || 'default-business-image.png'}
                layout="fill"
                objectFit="cover"
                alt="Uploaded Icon"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center">
                {variant === 'green' ? (
                  <>
                    <div className="flex-1 flex items-center justify-center">
                      {stIcons['upLoad']()}
                    </div>
                    <span className="text-green">{placeholderText}</span>
                  </>
                ) : null}
              </div>
            )}
          </div>
        )}
        {variant !== 'green' && (
          <button className="mt-2 text-black font-medium">
            <span className="underline">Change Icon</span>
          </button>
        )}
      </label>
    </div>
  );
};

export default ImageUploader;
