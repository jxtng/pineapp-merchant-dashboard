import ActionsPopupModal from '@/src/components/modals/ActionsPopupModal';
import Table from '@/src/components/table/Table';
import useStaff, {
  useGetStaff,
} from '@/src/hooks/dashboardQueries/staffQueries';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { IoMdEye } from 'react-icons/io';
import Spinner from '../../spinner';
import { useState } from 'react';

const ManagementView = () => {
  const router = useRouter();
  const [page, setPage] = useState<number>(0);

  const { staffActiveStatus } = useStaff();
  const { data, isLoading, isFetching } = useGetStaff(page + 1);

  const handleRowSelect = (selectedRows: any[]) => {
    console.log('Selected rows:', selectedRows);
  };
  const handleClick = (row: any, type: string) => {
    if (type === 'reactivate') {
      staffActiveStatus?.mutateAsync({ staffId: row?._id, isActive: true });
      return;
    }

    if (type === 'dismiss') {
      staffActiveStatus?.mutateAsync({ staffId: row?._id, isActive: false });
      return;
    }

    if (type === 'edit' || 'delete') {
      router.push(`staff/${row?._id}`);
      return;
    }
  };
  console.log({ data });
  const columns = [
    {
      Header: 'ID',
      accessor: 'id',
      Cell: (row: any) => (
        <span className="block max-w-[100px] truncate">#{row._id}</span>
      ),
    },
    {
      Header: 'Name',
      accessor: 'name',
      Cell: (row: any) => (
        <div className="flex gap-2 items-center">
          <div className="h-[1.6875rem] w-[1.6875rem] rounded-[50%] border-[1.5px] border-[#333333] overflow-hidden">
            <Image
              src={row.user.image}
              alt="Profile"
              width={27}
              height={27}
              className="object-cover h-full w-auto mx-auto"
            />
          </div>
          <div>
            <p>{row.user.name}</p>
            <p className="text-xs text-[#6E4C31] lowercase">{row?.role}</p>
          </div>
        </div>
      ),
    },
    {
      Header: 'Email',
      accessor: 'user.email',
    },
    {
      Header: 'Phone',
      accessor: 'user.phone_number',
    },
    {
      Header: 'Salary',
      accessor: 'salary',
    },
    // {
    //   Header: 'Schedule',
    //   accessor: 'schedule',
    //   Cell: (row: any) =>
    //     row?.shifts?.length > 0 ? (
    //       <span>
    //         {formatTo12Hour(row?.shifts[0]?.start_time)}-
    //         {formatTo12Hour(row?.shifts[0]?.end_time)}
    //       </span>
    //     ) : (
    //       <span>-</span>
    //     ),
    // },
    {
      Header: '',
      accessor: 'status',
      Cell: (row: any) => (
        <span className={row?.is_active ? 'text-[#008B4D]' : 'text-[#E70000]'}>
          {row?.is_active ? 'Active' : 'Deactivated'}
        </span>
      ),
    },
    {
      Header: '',
      accessor: 'actions',
      Cell: (row: any) => (
        <div className="flex">
          <button
            onClick={() => router.push(`staff/${row._id}`)}
            className="h-[1.375rem] w-[1.375rem] rounded-full bg-[#333333] text-sm text-white grid place-items-center"
          >
            <IoMdEye />
          </button>
          <ActionsPopupModal
            active={row?.is_active}
            onClick={(type) => handleClick(row, type)}
          />
        </div>
      ),
    },
  ];
  return (
    <div>
      {(isLoading || isFetching) && (
        <div className="w-full inset-0 absolute mx-auto mt-10">
          <Spinner />
        </div>
      )}
      <Table
        headerClasses={'bg-transparent text-black'}
        columns={columns}
        data={data?.staffs || []}
        selectableRows
        handleRowSelect={handleRowSelect}
        page={page}
        setPage={setPage}
        totalPages={Math.ceil(data?.meta?.total / data?.meta?.limit) ?? 0}
      />
    </div>
  );
};

export default ManagementView;
