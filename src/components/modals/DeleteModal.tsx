import { CgDanger } from "react-icons/cg";
import Modal from "./modal";
import { PrimaryButton } from "../button/button";
import Spinner from "../spinner";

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
      <CgDanger size={"2x"} className="w-12 h-12 mx-auto text-red-500" />
      <div className="min-h-[20vh] grid place-items-center">
        <p className="text-center">
          Are you sure you want to delete{" "}
          <span className="text-[#008B4D] font-medium">{selected?.name}</span>?
        </p>
        <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
          <PrimaryButton onClick={handleClose} disabled={isLoading}>
            No, Cancel
          </PrimaryButton>
          <PrimaryButton
            onClick={handleDelete}
            variant="red"
            disabled={isLoading}
          >
            {isLoading ? <Spinner /> : "Yes, Delete"}
          </PrimaryButton>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteModal;
