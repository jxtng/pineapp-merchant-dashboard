import { ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import React, { useRef, useState } from "react";
import { FaTrash } from "react-icons/fa6";
import DeleteConfirmationModal from "../../modals/DeleteConfirmationModal";
import { useProductCategoryMutations } from "@/src/hooks/dashboardQueries/productQueries";
import toast from "react-hot-toast";

type Actions = {
  openMenu: () => void;
  closeMenu: () => void;
};

type CategoryActionProps = {
  render: (actions: Actions) => React.ReactNode;
  categoryId: string;
  subCategoryId?: string;
};

export const CategoryAction = ({
  render: render,
  categoryId,
  subCategoryId,
}: CategoryActionProps) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const { deleteProductCategory, deleteProductSubCategory } =
    useProductCategoryMutations();

  const closeMenu = () => {
    setAnchorEl(null);
  };

  const openMenu = () => {
    setAnchorEl(triggerRef.current);
  };

  return (
    <div>
      <div ref={triggerRef}>{render?.({ openMenu, closeMenu })}</div>
      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={closeMenu}
        slotProps={{
          paper: { className: "w-fit" },
        }}
      >
        <MenuItem
          className="hover:text-red-500 [&_svg]:hover:fill-red-500 hover:bg-red-100"
          onClick={(e) => {
            e.stopPropagation();
            setIsDeleteModalOpen(true);
            closeMenu();
          }}
        >
          <ListItemIcon>
            <FaTrash />
          </ListItemIcon>
          <ListItemText>
            Delete {subCategoryId ? "Sub" : "Parent"} Category
          </ListItemText>
        </MenuItem>
      </Menu>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        onConfirm={async (e) => {
          let mutationPromise;
          if (subCategoryId) {
            mutationPromise = deleteProductSubCategory.mutateAsync({
              cat_id: categoryId,
              sub_cat_id: subCategoryId,
            });
          } else {
            mutationPromise = deleteProductCategory.mutateAsync(categoryId);
          }

          toast.promise(mutationPromise, {
            loading: "Deleting...",
            success: (data) => data.message || "Category deleted successfully",
            error: (error) => error.message || "Error deleting category",
          });
        }}
      />
    </div>
  );
};
