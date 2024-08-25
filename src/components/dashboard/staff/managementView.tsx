import staffImg from "@/src/assets/staff.png";
import ActionsPopupModal from "@/src/components/modals/ActionsPopupModal";
import Table from "@/src/components/table/Table";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoMdEye } from "react-icons/io";

const ManagementView = () => {
  const router = useRouter();
  const { allStaff } = useStaff();
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };
  const handleClick = (type: string) => {
    console.log({ type });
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
      Header: "Email",
      accessor: "email",
    },
    {
      Header: "Phone",
      accessor: "phone",
    },
    {
      Header: "Age",
      accessor: "age",
    },
    {
      Header: "Salary",
      accessor: "salary",
    },
    {
      Header: "Schedule",
      accessor: "schedule",
    },
    {
      Header: "",
      accessor: "status",
      Cell: (row: any) => (
        <span
          className={
            row.status === "Active" ? "text-[#008B4D]" : "text-[#E70000]"
          }
        >
          {row.status}
        </span>
      ),
    },
    {
      Header: "",
      accessor: "actions",
      Cell: (row: any) => (
        <div className="flex">
          <button
            onClick={() => router.push(`staff/${row.id}`)}
            className="h-[1.375rem] w-[1.375rem] rounded-full bg-[#333333] text-sm text-white grid place-items-center"
          >
            <IoMdEye />
          </button>
          <ActionsPopupModal
            active={row.status.toLowerCase() === "active"}
            onClick={handleClick}
          />
        </div>
      ),
    },
  ];
  return (
    <div>
      <Table
        headerClasses={"bg-transparent text-black"}
        columns={columns}
        data={allStaff}
        selectableRows
        handleRowSelect={handleRowSelect}
      />
    </div>
  );
};

export default ManagementView;
