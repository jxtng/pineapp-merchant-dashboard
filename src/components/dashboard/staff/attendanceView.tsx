import Table from "@/src/components/table/Table";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import { classNames } from "@/src/utils/function";
import Image from "next/image";
import { FaPen, FaSave } from "react-icons/fa";
import Spinner from "../../spinner";
import { isEmpty } from "lodash";
import { useState } from "react";

const AttendanceView = ({
  allStaff,
  page,
  setPage,
}: {
  allStaff: any;
  page: number;
  setPage: (x: number) => void;
}) => {
  const [selected, setSelected] = useState<Record<string, any> | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<string>("");

  const { staffLeaveStatus, recordStaffAttendance } = useStaff();
  const { data, isLoading, isFetching } = allStaff;

  const handleClick = async (row: any, status: string) => {
    setSelected(row);
    try {
      if (status === "absent" || status === "present" || status === "late") {
        await recordStaffAttendance.mutateAsync({
          staffId: row.staff_id,
          status: status.toLocaleUpperCase(),
          attendance_id: row.attendance?.id,
        });
      } else if (status === "leave") {
        await staffLeaveStatus.mutateAsync({
          staffId: row.staff_id,
          isOnLeave: !row.is_on_Leave,
        });
      }
      // Clear editing state after successful update
      setEditing(null);
      setNewStatus("");
      setSelected(null);
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleEditClick = (row: any) => {
    setEditing(row._id);
    setNewStatus(row.attendance?.status?.toLocaleLowerCase() || "");
  };

  const handleSaveClick = async (row: any) => {
    await handleClick(row, newStatus);
    // Modal will be closed by handleClick
  };

  const columns = [
    {
      Header: "ID",
      accessor: "id",
      Cell: (row: any) => <span>{row.staff_id}</span>,
    },
    {
      Header: "Name",
      accessor: "name",
      Cell: (row: any) => (
        <div className="flex gap-2 items-center">
          <div className="h-[1.6875rem] w-[1.6875rem] rounded-[50%] border-[1.5px] border-neutral-800 overflow-hidden">
            {row.image ? (
              <Image
                src={row.image}
                alt="Profile"
                width={27}
                height={27}
                className="object-cover h-full w-auto mx-auto"
              />
            ) : (
              <div className="h-full w-full bg-gray-200 grid place-items-center text-xs font-medium">
                {row.name
                  .split(" ")
                  .map((n: any[]) => n[0])
                  .join("")
                  .toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <p>{row.name}</p>
            <p className="text-xs text-[#6E4C31] lowercase">{row?.role}</p>
          </div>
        </div>
      ),
    },
    {
      Header: "Trainings",
      accessor: "schedule",
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: (row: any) => {
        const today = new Date(); // Gets the current date
        today.setHours(0, 0, 0, 0);

        const attendanceStatus = row?.is_on_Leave
          ? "on leave"
          : !isEmpty(row.attendance) &&
            new Date(row.attendance?.date) > new Date(today)
          ? row?.attendance?.status?.toLocaleLowerCase()
          : "";

        return (
          <div className="flex justify-end gap-2.5 font-poppins font-medium">
            {selected?._id === row?._id &&
            (recordStaffAttendance.isPending || staffLeaveStatus.isPending) ? (
              <Spinner />
            ) : attendanceStatus ? (
              editing === row._id ? (
                <>
                  <select
                    title="Status"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="text-xs py-2.5 px-[1.3125rem] rounded-[0.4675rem] capitalize cursor-pointer"
                  >
                    {statuses.map((status) => (
                      <option
                        key={status}
                        value={status}
                        className="capitalize cursor-pointer"
                      >
                        {status}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    title="Save"
                    onClick={() => handleSaveClick(row)}
                    className="bg-primary text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]"
                  >
                    <FaSave />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleEditClick(row)}
                  className={classNames(
                    attendanceStatus === "present"
                      ? "bg-primary"
                      : attendanceStatus === "absent"
                      ? "bg-red-500"
                      : attendanceStatus === "late"
                      ? "bg-yellowOrange"
                      : "bg-neutral-800",
                    "text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]"
                  )}
                >
                  <span className="capitalize">{attendanceStatus}</span>
                  <FaPen />
                </button>
              )
            ) : (
              <>
                {statuses.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleClick(row, item)}
                    className={classNames(
                      item === "present"
                        ? "bg-primary"
                        : item === "absent"
                        ? "bg-red-500"
                        : item === "late"
                        ? "bg-yellowOrange"
                        : "bg-neutral-800",
                      "text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]"
                    )}
                  >
                    <span className="capitalize">{item}</span>
                  </button>
                ))}
              </>
            )}
          </div>
        );
      },
    },
  ];
  return (
    <div>
      <Table
        headerClasses={"bg-transparent text-neutral-800"}
        columns={columns}
        data={data?.staffs}
        selectableRows
        handleRowSelect={() => {}}
        page={page}
        setPage={setPage}
        totalPages={Math.ceil(data?.meta?.total / data?.meta?.limit) ?? 0}
      />
      {(isLoading || isFetching) && (
        <div className="w-full inset-0 absolute mx-auto mt-10">
          <Spinner />
        </div>
      )}
    </div>
  );
};

export default AttendanceView;
const statuses = ["present", "absent", "late", "leave"];
