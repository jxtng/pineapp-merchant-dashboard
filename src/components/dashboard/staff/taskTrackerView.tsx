import Table from "@/src/components/table/Table";
import { useGetTasks, useTask } from "@/src/hooks/dashboardQueries/taskQueries";
import { classNames, formatIsoDate } from "@/src/utils/function";
import { useRouter } from "next/navigation";
import { IoMdEye } from "react-icons/io";
import TaskPopupMenu from "../../modals/TaskPopupMenu";
import NewTaskCard from "./newTaskCard";
import { useState } from "react";
import { Drawer } from "@mui/material";
import { PrimaryButton } from "../../button/button";
import Spinner from "../../spinner";
import Modal from "../../modals/modal";
import Select from "../../select/select";
import { CgDanger } from "react-icons/cg";

const TaskTrackerView = ({ search }: { search: string }) => {
  const router = useRouter();
  const { data, isLoading, isFetching } = useGetTasks();
  const [editMode, setEditMode] = useState<
    "" | "update" | "updateStatus" | "delete"
  >("");
  const [activeRow, setActiveRow] = useState<any>(null);
  const { deleteTask, updateTaskStatus } = useTask();

  const [newStatus, setNewStatus] = useState("");

  const filteredTasks = data?.tasks.filter((item: any) => {
    const searchTerms = search.toLowerCase().split(" ");

    if (!searchTerms.length) return true;

    return searchTerms.some(
      (term) =>
        item?.staff?.name.toLowerCase().includes(term) ||
        item?.status.toLowerCase().includes(term) ||
        item?.title.toLowerCase().includes(term) ||
        item?.description.toLowerCase().includes(term) ||
        item?.inception_date.toLowerCase().includes(term) ||
        item?.deadline.toLowerCase().includes(term)
    );
  });

  const handleClick = (row: any, type: string) => {
    setActiveRow(row);

    if (type === "updateStatus") {
      setEditMode("updateStatus");
      setNewStatus(row?.status);
      return;
    }

    if (type === "delete") {
      setEditMode("delete");
      return;
    }

    if (type === "edit") {
      setEditMode("update");
      return;
    }
  };

  const columns = [
    {
      Header: "Staff Name",
      accessor: "staff.name",
    },
    {
      Header: "Task Title",
      accessor: "title",
    },
    {
      Header: "Progress",
      accessor: "status",
      Cell: (row: any) => {
        const status = row.status.toUpperCase();

        return (
          <p
            className={classNames(
              status === "COMPLETED"
                ? "text-green-600"
                : status === "PENDING"
                ? "text-yellowOrange"
                : "text-sky-600",
              "font-semibold capitalize"
            )}
          >
            {row.status.toLocaleLowerCase()}
          </p>
        );
      },
    },
    {
      Header: "Inception Date",
      accessor: "inception_date",
      Cell: (row: any) => <>{formatIsoDate(row.inception_date)}</>,
    },
    {
      Header: "Deadline",
      accessor: "deadline",
      Cell: (row: any) => <>{formatIsoDate(row.inception_date)}</>,
    },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: (row: any) => (
        <div className="flex gap-1">
          <button
            type="button"
            title="View Task Details"
            onClick={() => router.push(`staff/task/${row._id}`)}
            className="p-1 rounded-full bg-neutral-800/70 text-sm text-white grid place-items-center hover:bg-neutral-800 transition-colors duration-300 ease-linear"
          >
            <IoMdEye />
          </button>
          <TaskPopupMenu onClick={(type) => handleClick(row, type)} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <Table
        headerClasses={"bg-transparent text-neutral-800"}
        columns={columns}
        data={filteredTasks || []}
        selectableRows
        loading={isLoading || isFetching}
      />
      <Drawer
        anchor={"right"}
        open={editMode === "update"}
        onClose={() => setEditMode("")}
      >
        <aside className="relative transition-transform duration-700 w-full px-6 overflow-y-auto py-b flex flex-col gap-4">
          <div className="flex flex-col items-center sticky top-0 left-0 w-full z-10 bg-white pt-5">
            <button
              type="button"
              onClick={() => {
                setEditMode("");
                setActiveRow(null);
              }}
              className="absolute top-4 left-2 rounded-full items-center text-center size-8 bg-neutral-800 text-white"
            >
              {editMode ? ">" : "<"}
            </button>

            <p className="text-neutral-800 font-semibold text-2xl whitespace-nowrap text-center">
              Edit task
            </p>

            <hr className="bg-neutral-800 mt-6 h-px w-full" />
          </div>

          <div className="pt-6">
            <NewTaskCard
              key="updateTask"
              data={activeRow}
              onCancel={() => {
                setEditMode("");
                setActiveRow(null);
              }}
            />
          </div>
        </aside>
      </Drawer>

      <Modal
        isOpen={editMode === "updateStatus"}
        onClose={() => setEditMode("")}
        className="max-w-lg"
      >
        <div className="min-h-[20vh] grid gap-4">
          <p className="text-xl font-semibold">Select new status</p>
          <Select
            variant="plain"
            placeholder="Select Status"
            value={newStatus}
            options={[
              { label: "Completed", value: "COMPLETED" },
              { label: "Pending", value: "PENDING" },
              { label: "In Progress", value: "PROGRESS" },
            ]}
            name="filter"
            onSelect={({ value }: { value: string }) => setNewStatus(value)}
          />

          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton
              variant="transparent"
              onClick={() => setEditMode("")}
              disabled={updateTaskStatus.isPending}
            >
              Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={async () => {
                if (!activeRow) return;
                updateTaskStatus.mutate(
                  {
                    taskId: activeRow?._id,
                    status: newStatus,
                  },
                  {
                    onSuccess: () => {
                      setEditMode("");
                      setActiveRow(null);
                      setNewStatus("");
                    },
                  }
                );
              }}
              disabled={updateTaskStatus.isPending}
            >
              {updateTaskStatus.isPending ? <Spinner /> : "Update Status"}
            </PrimaryButton>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={editMode === "delete"}
        onClose={() => setEditMode("")}
        className="max-w-lg"
      >
        <CgDanger size={"2x"} className="w-12 h-12 mx-auto text-red-500" />
        <div className="min-h-[20vh] grid place-items-center">
          <p>
            Are you sure you want to delete{" "}
            <span className="text-primary font-medium">
              {data?.staff?.name}
            </span>
            ?
          </p>
          <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
            <PrimaryButton
              onClick={() => setEditMode("")}
              disabled={deleteTask?.isPending}
            >
              No, Cancel
            </PrimaryButton>
            <PrimaryButton
              onClick={() =>
                deleteTask.mutate(activeRow?._id, {
                  onSuccess: () => {
                    setEditMode("");
                  },
                })
              }
              variant="red"
              disabled={deleteTask?.isPending}
            >
              {deleteTask?.isPending ? <Spinner /> : "Yes, Delete"}
            </PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TaskTrackerView;
