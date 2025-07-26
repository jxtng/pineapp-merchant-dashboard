import Table from "@/components/table/Table";
import { useGetTasks, useTask } from "@/hooks/dashboardQueries/taskQueries";
import { classNames, formatIsoDate } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { IoMdEye } from "react-icons/io";
import TaskPopupMenu from "../../modals/TaskPopupMenu";
import NewTaskCard from "./newTaskCard";
import { useState } from "react";
import { Drawer } from "@mui/material";
import { PrimaryButton } from "../../button/button";
import LegacySpinner from "../../spinner";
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
        item?.deadline.toLowerCase().includes(term),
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
              "font-semibold capitalize",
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
            className="grid place-items-center rounded-full bg-neutral-800/70 p-1 text-sm text-white transition-colors duration-300 ease-linear hover:bg-neutral-800"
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
        <aside className="py-b relative flex w-full flex-col gap-4 overflow-y-auto px-6 transition-transform duration-700">
          <div className="sticky top-0 left-0 z-10 flex w-full flex-col items-center bg-white pt-5">
            <button
              type="button"
              onClick={() => {
                setEditMode("");
                setActiveRow(null);
              }}
              className="absolute top-4 left-2 size-8 items-center rounded-full bg-neutral-800 text-center text-white"
            >
              {editMode ? ">" : "<"}
            </button>

            <p className="text-center text-2xl font-semibold whitespace-nowrap text-neutral-800">
              Edit task
            </p>

            <hr className="mt-6 h-px w-full bg-neutral-800" />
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
        <div className="grid min-h-[20vh] gap-4">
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

          <div className="flex gap-4 max-sm:mt-5 max-sm:flex-col">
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
                  },
                );
              }}
              disabled={updateTaskStatus.isPending}
            >
              {updateTaskStatus.isPending ? <LegacySpinner /> : "Update Status"}
            </PrimaryButton>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={editMode === "delete"}
        onClose={() => setEditMode("")}
        className="max-w-lg"
      >
        <CgDanger size={"2x"} className="mx-auto h-12 w-12 text-red-500" />
        <div className="grid min-h-[20vh] place-items-center">
          <p>
            Are you sure you want to delete{" "}
            <span className="font-medium text-primary">
              {data?.staff?.name}
            </span>
            ?
          </p>
          <div className="flex gap-4 max-sm:mt-5 max-sm:flex-col">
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
              {deleteTask?.isPending ? <LegacySpinner /> : "Yes, Delete"}
            </PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TaskTrackerView;
