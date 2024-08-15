import { DefaultToastOptions, ToastType, toast } from 'react-hot-toast';
import Cookies from 'js-cookie';

interface ToastOptions extends DefaultToastOptions {
  type?: ToastType;
}

export function classNames(...classes: any) {
  return classes.filter(Boolean).join(' ');
}

export const addCommasToNumber = (number: number) => {
  if (!number && number !== 0) return;
  if (number === 0) return 0;
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const getToken = () => {
  return Cookies.get('token');
};

export const notify = (message: string, options?: ToastOptions): string => {
  options = options || {};
  options.type = options.type || 'custom';
  options.position = 'top-right';

  switch (options.type) {
    case 'success':
      return toast.success(message, options);
    case 'error':
      return toast.error(message, options);
    case 'loading':
      return toast.loading(message, options);
    default:
      return toast.custom(message, options);
  }
};
