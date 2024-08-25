import Cookies from "js-cookie";
import { DefaultToastOptions, ToastType, toast } from "react-hot-toast";

interface ToastOptions extends DefaultToastOptions {
  type?: ToastType;
}

export function classNames(...classes: any) {
  return classes.filter(Boolean).join(" ");
}

export const addCommasToNumber = (number: number) => {
  if (!number && number !== 0) return;
  if (number === 0) return 0;
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const getToken = () => {
  return Cookies.get("token");
};

export const notify = (message: string, options?: ToastOptions): string => {
  options = options || {};
  options.type = options.type || "custom";
  options.position = "top-right";

  switch (options.type) {
    case "success":
      return toast.success(message, options);
    case "error":
      return toast.error(message, options);
    case "loading":
      return toast.loading(message, options);
    default:
      return toast.custom(message, options);
  }
};

//convert Image to base 64 imageUtils.js

// export const convertImageToBase64 = (file: any) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);

//     reader.onload = () => {
//       resolve(reader.result);
//     };

//     reader.onerror = (error) => {
//       reject(error);
//     };
//   });
// };

export const triggerFileInput = (id: string) => {
  const fileInput = document.getElementById(id);
  if (fileInput) {
    fileInput.click();
  } else {
    console.error(`Element with ID '${id}' not found.`);
  }
};

export const convertImageToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};