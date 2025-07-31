import { stIcons } from "@/assets/icons";
import { ConfirmationDialog } from "@/components/modals/DeleteConfirmationModal";
import { useStaffPerformance } from "@/hooks/dashboardQueries/useStaffPerformance";
import { ListItemIcon, Menu, MenuItem } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoMdEye } from "react-icons/io";

export default function PerformanceTableAction({ row }: { row: any }) {
  const router = useRouter();
  const [rowToDelete, setRowToDelete] = useState<any>(null);
  const { deleteReview } = useStaffPerformance();

  const [anchorElement, setAnchorElement] = useState<null | HTMLElement>(null);

  const options = [
    {
      icon: <IoMdEye />,
      label: "View",
      onClick(row: any) {
        router.push(`/dashboard/staff/performance/${row._id}`);
      },
    },
    {
      icon: stIcons["edit"](),
      label: "Edit Review",
      name: "edit",
      onClick(row: any) {
        router.push(`/dashboard/staff/performance/edit/${row._id}`);
      },
    },
    {
      icon: stIcons["delete"](),
      label: "Delete Review",
      name: "delete",
      onClick(row: any) {
        setRowToDelete(row);
      },
    },
  ];

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorElement(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorElement(null);
  };

  return (
    <>
      <div>
        <button
          aria-haspopup="true"
          aria-expanded={!!anchorElement ? "true" : undefined}
          onClick={(e) => setAnchorElement(e.currentTarget)}
        >
          <BsThreeDotsVertical />
        </button>
        <Menu
          open={!!anchorElement}
          onClose={() => setAnchorElement(null)}
          anchorEl={anchorElement}
          slotProps={{
            paper: {
              sx: {
                width: "fit-content",
              },
            },
          }}
        >
          {options?.map((option) => (
            <MenuItem
              key={option.label}
              onClick={() => {
                handleClose();
                option.onClick(row);
              }}
              data-slot="menu-item"
            >
              <ListItemIcon>{option.icon}</ListItemIcon>
              {option.label}
            </MenuItem>
          ))}
        </Menu>
      </div>

      <ConfirmationDialog
        open={!!rowToDelete}
        onOpenChange={() => setRowToDelete(null)}
        onConfirm={async () => {
          await new Promise((res) => {
            deleteReview.mutate(rowToDelete._id, { onSuccess: res });
          });
        }}
      />
    </>
  );
}
