import { isModalOpenAtom } from '@/src/store/modal';
import { classNames } from '@/src/utils/function';
import { useAtom } from 'jotai';
import { ReactNode } from 'react';
import { FaX } from 'react-icons/fa6';

// Custom hook for modal actions
export const useModal = () => {
  const [isOpen, setIsOpen] = useAtom(isModalOpenAtom);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  return { isOpen, openModal, closeModal };
};

interface ModalProps {
  children: ReactNode;
  className?: string;
  onClose?: () => void;
}

const Modal = ({ children, className, onClose }: ModalProps) => {
  const [isOpen] = useAtom(isModalOpenAtom);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      {onClose ? (
        <div
          className={classNames(
            'relative px-4 max-md:max-w-[90vw]  md:px-8 w-full rounded-lg bg-[#FCFCFC] pb-4 pt-12',
            className ?? 'max-w-[42.75rem]'
          )}
        >
          <button
            className="absolute top-2 right-4 border rounded-full h-10 w-10 flex items-center justify-center text-[#838384] hover:opacity-80 z-50"
            onClick={onClose}
          >
            <FaX />
          </button>
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
};

export default Modal;
