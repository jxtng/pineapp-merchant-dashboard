import { ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import React, { useState } from "react";
import { FaTrash } from "react-icons/fa6";
import DeleteConfirmationModal from "../../modals/DeleteConfirmationModal";
import { useDeleteProductCategory } from "@/src/hooks/dashboardQueries/productQueries";

export const CategoryButton = ({
  isActive,
  children,
  onClick,
  categoryId,
}: {
  isActive: boolean;
  children: React.ReactNode;
  categoryId: string;
  onClick: () => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const deleteProductCategory = useDeleteProductCategory();

  const handleClose = () => {
    console.log("closed");
    setAnchorEl(null);
  };

  return (
    <div>
      <button
        type="button"
        className={`font-medium capitalize px-4 py-2 text-sm transition-all duration-300 border-b-2 rounded-sm ${
          isActive ? "shadow-sm border-primary text-primary" : "border-gray-50"
        }`}
        onClick={onClick}
        onContextMenu={(e) => {
          e.preventDefault();
          setAnchorEl(e.currentTarget);
        }}
      >
        {children}
      </button>
      <Menu
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: { className: "w-fit" },
        }}
      >
        <MenuItem
          className="hover:text-red-500 [&_svg]:hover:fill-red-500 hover:bg-red-100"
          onClick={() => {
            setIsDeleteModalOpen(true);
            setAnchorEl(null);
          }}
        >
          <ListItemIcon>
            <FaTrash />
          </ListItemIcon>
          <ListItemText>Delete Sub Category</ListItemText>
        </MenuItem>
      </Menu>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        onConfirm={async () => {
          await deleteProductCategory.mutateAsync(categoryId);
        }}
      />
    </div>
  );
};
