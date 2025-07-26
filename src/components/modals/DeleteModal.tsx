import { CgDanger } from "react-icons/cg";
import Modal from "./modal";
import { PrimaryButton } from "../button/button";
import LegacySpinner from "../spinner";

const DeleteModal = ({
  isOpen,
  setIsOpen,
  selected,
  handleClose,
  handleDelete,
  isLoading,
}: {
  isOpen: boolean;
  setIsOpen: (x: boolean) => void;
  selected: Record<string, any>;
  handleClose: () => void;
  handleDelete: () => void;
  isLoading: boolean;
}) => {
  return (
    <Modal isOpen={isOpen} onClose={handleClose} className="max-w-lg">
      <CgDanger size={"2x"} className="mx-auto h-12 w-12 text-red-500" />
      <div className="grid min-h-[20vh] place-items-center">
        <p className="text-center">
          Are you sure you want to delete{" "}
          <span className="font-medium text-primary">{selected?.name}</span>?
        </p>
        <div className="flex gap-4 max-sm:mt-5 max-sm:flex-col">
          <PrimaryButton onClick={handleClose} disabled={isLoading}>
            No, Cancel
          </PrimaryButton>
          <PrimaryButton
            onClick={handleDelete}
            variant="red"
            disabled={isLoading}
          >
            {isLoading ? <LegacySpinner /> : "Yes, Delete"}
          </PrimaryButton>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteModal;
