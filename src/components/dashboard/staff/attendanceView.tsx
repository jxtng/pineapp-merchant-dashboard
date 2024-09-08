import staffImg from "@/src/assets/staff.png";
import Table from "@/src/components/table/Table";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import { classNames } from "@/src/utils/function";
import Image from "next/image";
import { useState } from "react";
import { FaPen } from "react-icons/fa";

const AttendanceView = () => {
  const { allStaff } = useStaff();
  const [data, setData] = useState(allStaff.data);
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };
  const handleClick = (row: any, status: string) => {
    const newData = data?.map((item: any) => {
      if (item.id === row.id) {
        return { ...item, attendanceStatus: status };
      }
      return item;
    });
    setData(newData);
  };

  const columns = [
    {
      Header: "ID",
      accessor: "id",
      Cell: (row: any) => <span>#{row.id}</span>,
    },
    {
      Header: "Name",
      accessor: "name",
      Cell: (row: any) => (
        <div className="flex gap-2 items-center">
          <div className="h-[1.6875rem] w-[1.6875rem] rounded-[50%] border-[1.5px] border-[#333333] overflow-hidden">
            <Image
              src={staffImg}
              alt="Profile"
              className="object-cover h-full w-auto"
            />
          </div>
          <div>
            <p>{row.name}</p>
            <p className="text-xs text-[#6E4C31]">{row.position}</p>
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
      Cell: (row: any) => (
        <div className="flex justify-end gap-2.5 font-poppins font-medium">
          {row.attendanceStatus ? (
            <button
              className={classNames(
                row.attendanceStatus === "present"
                  ? "bg-[#008B4D]"
                  : row.attendanceStatus === "absent"
                  ? "bg-[#E70000]"
                  : row.attendanceStatus === "half shift"
                  ? "bg-yellowOrange"
                  : "bg-[#292C2D]",
                "text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]"
              )}
            >
              <span className="capitalize">{row.attendanceStatus}</span>
              <FaPen />
            </button>
          ) : (
            <>
              {statuses.map((item) => (
                <button
                  key={item}
                  onClick={() =>
                    handleClick(row, item === "leave" ? "on leave" : item)
                  }
                  className={classNames(
                    item === "present"
                      ? "bg-[#008B4D]"
                      : item === "absent"
                      ? "bg-[#E70000]"
                      : item === "half shift"
                      ? "bg-yellowOrange"
                      : "bg-[#292C2D]",
                    "text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]"
                  )}
                >
                  <span className="capitalize">{item}</span>
                </button>
              ))}
            </>
          )}
        </div>
      ),
    },
  ];
  return (
    <div>
      <Table
        headerClasses={"bg-transparent text-black"}
        columns={columns}
        data={data}
        selectableRows
        handleRowSelect={handleRowSelect}
      />
    </div>
  );
};

export default AttendanceView;
const statuses = ["present", "absent", "half shift", "leave"];
