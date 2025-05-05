import ActionsPopupModal from "@/src/components/modals/ActionsPopupModal";
import Table from "@/src/components/table/Table";
import useStaff from "@/src/hooks/dashboardQueries/staffQueries";
import { formatTo12Hour } from "@/src/utils/function";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoMdEye } from "react-icons/io";

const ManagementView = ({
  allStaff,
  page,
  setPage,
}: {
  allStaff: any;
  page: number;
  setPage: (x: number) => void;
}) => {
  const router = useRouter();
  const { data, isLoading, isFetching } = allStaff;
  const { staffActiveStatus } = useStaff();

  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };
  const handleClick = (row: any, type: string) => {
    if (type === "reactivate") {
      staffActiveStatus?.mutateAsync({ staffId: row?._id, isActive: true });
      return;
    }

    if (type === "dismiss") {
      staffActiveStatus?.mutateAsync({ staffId: row?._id, isActive: false });
      return;
    }

    if (type === "edit" || "delete") {
      router.push(`staff/${row?._id}`);
      return;
    }
  };

  const columns = [
    {
      Header: "ID",
      accessor: "id",
      Cell: (row: any) => <span className="block">{row.staff_id}</span>,
    },
    {
      Header: "Name",
      accessor: "name",
      Cell: (row: any) => (
        <div className="flex gap-2 items-center">
          <div className="h-[1.6875rem] w-[1.6875rem] rounded-[50%] border-[1.5px] border-neutral-800 overflow-hidden">
            {row.user.image ? (
              <Image
                src={row.user.image}
                alt="Profile"
                width={27}
                height={27}
                className="object-cover h-full w-auto mx-auto"
              />
            ) : (
              <div className="h-full w-full bg-gray-200 grid place-items-center text-xs font-medium">
                {row.user.name
                  .split(" ")
                  .map((n: any[]) => n[0])
                  .join("")
                  .toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <p>{row.user.name}</p>
            <p className="text-xs text-[#6E4C31] capitalize">
              {String(row?.role).toLowerCase()}
            </p>
          </div>
        </div>
      ),
    },
    {
      Header: "Email",
      accessor: "user.email",
    },
    {
      Header: "Phone",
      accessor: "user.phone_number",
    },
    {
      Header: "Salary",
      accessor: "salary",
      Cell: (row: any) => {
        const totalSalary =
          row?.salary?.basic +
          (row?.salary?.allowances?.reduce(
            (acc: number, curr: any) => acc + curr.amount,
            0
          ) || 0) -
          (row?.salary?.deductions?.reduce(
            (acc: number, curr: any) => acc + curr.amount,
            0
          ) || 0);
        return <span>₦{totalSalary?.toLocaleString() || 0}</span>;
      },
    },
    {
      Header: "Schedule",
      accessor: "schedule",
      Cell: (row: any) =>
        row?.shifts?.length > 0 ? (
          <span>
            {formatTo12Hour(row?.shifts[0]?.start_time)}-
            {formatTo12Hour(row?.shifts[0]?.end_time)}
          </span>
        ) : (
          <span>-</span>
        ),
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: (row: any) => (
        <span className={row?.is_active ? "text-primary" : "text-red-500"}>
          {row?.is_active ? "Active" : "Dismissed"}
        </span>
      ),
    },
    {
      Header: "View",
      accessor: "actions",
      Cell: (row: any) => (
        <div className="flex gap-1">
          <button
            type="button"
            title="View Staff Details"
            onClick={() => router.push(`staff/${row._id}`)}
            className="p-1 rounded-full bg-neutral-800/70 text-sm text-white grid place-items-center hover:bg-neutral-800 transition-colors duration-300 ease-linear"
          >
            <IoMdEye />
          </button>
          {/* <ActionsPopupModal
            active={row?.is_active}
            onClick={(type) => handleClick(row, type)}
          /> */}
        </div>
      ),
    },
  ];

  return (
    <div>
      <Table
        headerClasses={"bg-transparent text-neutral-800"}
        columns={columns}
        data={data?.staffs || []}
        selectableRows
        handleRowSelect={handleRowSelect}
        page={page}
        setPage={setPage}
        loading={isLoading || isFetching}
        totalPages={Math.ceil(data?.meta?.total / data?.meta?.limit) ?? 0}
      />
    </div>
  );
};

export default ManagementView;
