import toast from "react-hot-toast";

const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

export const uploadImageToCloudinary = async (file: File) => {
  try {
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

    return { imageUrl, publicId };
  } catch (error) {
    console.error("Error uploading image to Cloudinary: ", error);
    toast(`Error uploading file "${file.name}": ${error}`);
    return { error };
  }
};
