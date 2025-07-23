"use client";
import React from "react";
import Image from "next/image";
import { FaTimes, FaUpload } from "react-icons/fa";
import uploadIcon from "@/src/assets/dashboardIcons/uploadIcon.png";

interface FileUploadProps {
  id: string;
  label: string;
  accept?: string;
  value: File | null;
  onChange: (file: File | null) => void;
  error?: string;
  touched?: boolean;
  placeholder?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
  id,
  label,
  accept = ".pdf,.csv,.xlsx",
  value,
  onChange,
  error,
  touched,
  placeholder = "Choose file or drag and drop",
}) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0] || null;
    onChange(file);
  };

  const handleRemoveFile = () => {
    onChange(null);
  };

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-600 mb-2"
      >
        {label}
      </label>

      {!value ? (
        <label
          htmlFor={id}
          className="relative w-full flex justify-between items-center gap-0 border border-gray-400 border-opacity-30 rounded-[10px] cursor-pointer hover:border-primary transition-colors group h-16"
        >
          <input
            id={id}
            type="file"
            accept={accept}
            className="absolute top-0 left-0 w-full h-full opacity-0 z-10 cursor-pointer"
            onChange={handleFileChange}
            aria-label={label}
          />
          <div className="pl-4 text-neutral-800 lg:text-[14px] sm:text-[12px] font-medium text-sm group-hover:text-primary transition-colors">
            {placeholder}
          </div>
          <div className="flex items-center justify-center w-[65px] h-full bg-green-100 rounded-r-[10px] group-hover:bg-primary/10 transition-colors">
            <Image
              src={uploadIcon}
              alt="upload icon"
              width={15}
              height={15}
              className="group-hover:opacity-80 transition-opacity"
            />
          </div>
        </label>
      ) : (
        <div className="relative w-full h-[65px] flex justify-between items-center gap-0 border-[0.5px] border-green-500 bg-green-50 rounded-[10px] px-4">
          <div className="text-green-700 lg:text-[14px] sm:text-[12px] font-medium text-sm flex items-center gap-2">
            <FaUpload className="text-green-600" size={14} />
            <span className="truncate max-w-[200px]">{value.name}</span>
          </div>
          <button
            type="button"
            onClick={handleRemoveFile}
            className="flex items-center justify-center w-[40px] h-[40px] bg-red-100 hover:bg-red-200 rounded-full transition-colors group"
            title="Remove file"
          >
            <FaTimes
              className="text-red-600 group-hover:text-red-700"
              size={14}
            />
          </button>
        </div>
      )}

      {error && touched && <p className="text-sm text-red-600 mt-1">{error}</p>}

      {value && (
        <p className="text-sm text-green-600 mt-1">
          File size: {(value.size / 1024 / 1024).toFixed(2)} MB
        </p>
      )}
    </div>
  );
};

export default FileUpload;
