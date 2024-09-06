import Table from '@/src/components/table/Table';
import useStaff from '@/src/hooks/dashboardQueries/staffQueries';
import { classNames } from '@/src/utils/function';
import Image from 'next/image';
import { FaPen } from 'react-icons/fa';

const AttendanceView = () => {
  const {
    allStaff: { data },
    staffLeaveStatus,
    recordStaffAttendance,
  } = useStaff();
  const handleRowSelect = (selectedRows: any[]) => {
    console.log('Selected rows:', selectedRows);
  };
  const handleClick = (row: any, status: string) => {
    console.log(status);
    if (status === 'absent' || status === 'present')
      return recordStaffAttendance.mutateAsync({
        staffId: row.id,
        status,
      });
    const newData = data.map((item: any) => {
      if (item.id === row.id) {
        return { ...item, attendanceStatus: status };
      }
      return item;
    });
    // setData(newData);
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
      Header: 'Trainings',
      accessor: 'schedule',
    },
    {
      Header: 'Status',
      accessor: 'status',
      Cell: (row: any) => (
        <div className="flex justify-end gap-2.5 font-poppins font-medium">
          {row.attendanceStatus ? (
            <button
              className={classNames(
                row.attendanceStatus === 'present'
                  ? 'bg-[#008B4D]'
                  : row.attendanceStatus === 'absent'
                  ? 'bg-[#E70000]'
                  : row.attendanceStatus === 'half shift'
                  ? 'bg-yellowOrange'
                  : 'bg-[#292C2D]',
                'text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]'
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
                    handleClick(row, item === 'leave' ? 'on leave' : item)
                  }
                  className={classNames(
                    item === 'present'
                      ? 'bg-[#008B4D]'
                      : item === 'absent'
                      ? 'bg-[#E70000]'
                      : item === 'half shift'
                      ? 'bg-yellowOrange'
                      : 'bg-[#292C2D]',
                    'text-white rounded-[0.4675rem] flex items-center justify-center gap-[0.5919rem] text-xs py-2.5 px-[1.3125rem]'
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
        headerClasses={'bg-transparent text-black'}
        columns={columns}
        data={data?.staffs}
        selectableRows
        handleRowSelect={handleRowSelect}
      />
    </div>
  );
};

export default AttendanceView;
const statuses = ['present', 'absent', 'half shift', 'leave'];
