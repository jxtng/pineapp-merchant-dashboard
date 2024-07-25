import { isModalOpenAtom } from "@/src/store/modal";
import { useAtom } from "jotai";
import { ReactNode } from "react";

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
}

const Modal = ({ children, className }: ModalProps) => {
  const [isOpen, setIsOpen] = useAtom(isModalOpenAtom);

  if (!isOpen) return null;

  return (
    <div className="fixed  inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      {children}
    </div>
  );
};

export default Modal;
