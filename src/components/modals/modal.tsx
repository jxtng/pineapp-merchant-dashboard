import { isModalOpenAtom } from "@/src/store/modal";
import { classNames } from "@/src/utils/function";
import { useAtom } from "jotai";
import { ReactNode } from "react";
import { FaX } from "react-icons/fa6";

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
  isOpen: boolean;
}

const Modal = ({ children, className, onClose, isOpen }: ModalProps) => {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only close if clicking directly on the backdrop
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-800 bg-opacity-50 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      {onClose ? (
        <div
          className={classNames(
            "relative px-4 max-md:max-w-[90vw]  md:px-8 w-full rounded-2xl bg-[#FCFCFC] pb-4 pt-12",
            className ?? "max-w-[42.75rem]"
          )}
        >
          <button
            type="button"
            aria-label="Close Modal"
            className="absolute top-6 right-6 border rounded-full p-1 flex items-center justify-center text-[#838384] hover:opacity-80 z-50"
            onClick={onClose}
          >
            <FaX className="size-2.5" />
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
