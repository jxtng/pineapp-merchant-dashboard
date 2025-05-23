import { stIcons } from "@/src/assets/icons";
import DeleteModal from "@/src/components/modals/DeleteModal";
import { useStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoMdEye } from "react-icons/io";

export default function PerformanceTableAction({ row }: { row: any }) {
  const router = useRouter();
  const [rowToDelete, setRowToDelete] = useState<any>(null);
  const { deleteReview } = useStaffPerformance();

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

  return (
    <>
      <Menu>
        <MenuButton className="h-[1.375rem] w-[1.375rem">
          <BsThreeDotsVertical />
        </MenuButton>
        <MenuItems
          anchor="bottom"
          transition
          className="origin-top transition duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 bg-white rounded-lg px-4 py-3 space-y-3 min-w-[13.4375rem] pb-[1.375rem]"
        >
          {options?.map((option) => (
            <MenuItem
              key={option.label}
              as={"button"}
              className={
                "flex gap-1 py-1 items-center text-sm border-b-[1.5px] border-[#008B4D17] w-full"
              }
              onClick={() => option.onClick(row)}
            >
              {option.icon}
              <span className="block data-[focus]:bg-blue-100">
                {option.label}
              </span>
            </MenuItem>
          ))}
        </MenuItems>
      </Menu>
      <DeleteModal
        isOpen={!!rowToDelete}
        setIsOpen={() => setRowToDelete(null)}
        selected={rowToDelete}
        handleClose={() => setRowToDelete(null)}
        handleDelete={() => {
          deleteReview.mutate(rowToDelete._id, {
            onSuccess() {
              setRowToDelete(false);
            },
          });
        }}
        isLoading={deleteReview.isPending}
      />
    </>
  );
}
