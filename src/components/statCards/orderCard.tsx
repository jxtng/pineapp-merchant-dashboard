import { FaPen, FaTrash } from "react-icons/fa";

type Props = { status?: string };

const OrderCard = (props: Props) => {
  return (
    <div className="h-[539px] p-[15px]  w-[300px] md:items-start items-center lg:w-[381px] font-manrope bg-[#008B4D]/[4%] border-[1px] border-[#008B4D] rounded-[10px]">

      <CardHeader status={props.status} />
      <CardTable />
      <div className="flex-grow gap-2 h-[180px] w-full flex flex-row items-center justify-between">
        <button
          type="button"
          className="flex gap-2 items-center  border-[1px] border-[#E70000] lg:h-[3.5rem] h-[3rem] px-[30px] w-fit rounded-md"
        >
          <FaTrash className="text-[#E70000]" />
        </button>
        <button
          type="button"
          className="flex gap-2 items-center border-[1px] border-[#F57939] lg:h-[3.5rem] h-[3rem] px-[30px] w-fit rounded-md"
        >
          <FaPen className="text-[#F57939]" />
        </button>
        <button
          type="button"
          className="flex gap-2 items-center text-green border-[1px] border-green lg:h-[3.5rem] h-[3rem] px-[30px] w-full text-center justify-center rounded-md"
        >
          Bill Paid
        </button>
      </div>
    </div>
  );
};

export default OrderCard;

const CardHeader: React.FC<{ status?: string }> = ({ status }) => {
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row items start justify-between w-full">
        <div className="flex  gap-2 flex-row items-start flex-1 w-full">
          <div className="lg:w-[60px] h-[40px] w-[40px] lg:h-[60px] items-center justify-center flex  bg-green rounded-[5px]">
            <p className="lg:text-[25px] text-[20px] leading-[30px] lg:leading-[37.5px] text-center text-white font-[500]">
              01
            </p>
          </div>
          <div className="flex flex-col">
            <p className="font-[500] text-[16px] leading-[24px] text-[#333333]">
              Joy Watson
            </p>
            <p className="font-[300] text-[12px] text-[#333333] leading-[18px]">
              Order # 990
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end justify-end">
          <p
            className={` w-[66px] h-[28px] rounded-[5px] flex items-center justify-center text-center   ${
              status === "Ready"
                ? "bg-[#95F699]"
                : status === "In process"
                ? "bg-[#FFEDBE]"
                : status === "Cancelled"
                ? "bg-[#FFEDBE]"
                : "bg-[#B2E8FF]"
            } text-[12px] font-[300] leading-[18px] text-[#333333]`}
          >
            {status}
          </p>
          <div className="flex flex-row items-center justify-center gap-3">
            <div
              className={`rounded-full ${
                status === "Ready"
                  ? "bg-[#95F699]"
                  : status === "In process"
                  ? "bg-[#FFEDBE]"
                  : status === "Cancelled"
                  ? "bg-[#E70000]"
                  : "bg-[#B2E8FF]"
              }  w-[6px] h-[6px] `}
            />
            <p className="text-[12px] font-[300] leading-[18px] text-[#333333]">
              Ready to serve
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-row my-2 justify-between items-start flex-1 w-full">
        <p className=" text-[14px] leading-[18px] lg:text-[16px] w-full items-start  font-[300] lg:leading-[24px] text-[#333333]">
          Wednesday, 28, 2024
        </p>

        <p className="text-[14px] leading-[18px] lg:text-[16px] w-full items-start  font-[300] lg:leading-[24px] text-[#333333]">
          4:48 PM
        </p>
      </div>
      <div className="w-full h-[1px] my-2 bg-[#5E5E5E] " />
    </div>
  );
};

const CardTable = () => {
  const tableData = [
    {
      column2: "Scrambled eggs with toast",
      column3: "Row 1 Col 3",
    },
    { column2: "Smoked Salmon Bagel", column3: "Row 2 Col 3" },
    { column2: "Belgian Wlfles", column3: "Row 3 Col 3" },
    { column2: "Classi Lemoniade", column3: "Row 3 Col 3" },
  ];

  const Thead = ["Qty", "Items", "Price"];

  return (
    <div className="flex flex-col w-full">
      <div className="overflow-x-scroll h-[200px] overflow-y-scroll ">
        <table className="min-w-full ">
          <thead className="bg-gray-50">
            <tr>
              {Thead.map((list, i) => (
                <th
                  key={i}
                  className="px-2 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {list}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="">
            {tableData.map((row, index) => (
              <tr key={index}>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-gray-900">
                  {index}
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-gray-900">
                  {row.column2}
                </td>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-gray-900">
                  {row.column3}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="w-full h-[1px] my-3 bg-[#5E5E5E] " />
      <div className="flex w-full">
        <p className="text-start w-full flex items-start">C-Tax</p>
        <p className=" text-end flex w-full items-end justify-end">#64</p>
      </div>
      <div className="flex w-full">
        <p className="text-start w-full flex items-start">Total</p>
        <p className=" text-end flex w-full items-end justify-end">#657</p>
      </div>
    </div>
  );
};
