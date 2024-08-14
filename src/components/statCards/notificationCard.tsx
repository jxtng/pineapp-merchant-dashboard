import msg from "@/src/assets/dashboardIcons/notificationMsg.svg";
import Image from "next/image";
import { FaTrash } from "react-icons/fa6";
type Props = { title: string; desc: string; readStatus: boolean; date: string };

const NotificationCard = (props: Props) => {
  return (
    <div className="flex flex-col lg:flex-row w-full h-auto py-3 font-manrope border-b-[1px] border-b-[#5E5E5E]">
      <div className="lg:w-[80%] w-full h-auto md:gap-4 gap-2 lg:gap-8 justify-start items-start lg:items-center flex">
        <div className="items-center flex relative justify-center p-[6px] md:p-0  md:w-[65px] md:h-[65px] rounded-[8px] bg-[#F99C32]/[10%]">
          <Image alt="" width={19} height={18} src={msg} />
          <div
            className={` ${
              props.readStatus ? "bg-gray" : "bg-[#34C759]"
            } rounded-full md:w-[4.8px] w-[4px] h-[4px] md:h-[4.8px] absolute top-[5.5px] right-[4.8px] md:top-[23px] md:right-[23px]`}
          />
        </div>

        <div className="flex flex-col break-words whitespace-normal">
          <p
            className={`text-sm  ${
              props.readStatus ? "font-normal" : "font-bold"
            } `}
          >
            {props.title}
          </p>
          <p className="text-base font-[300]">{props.desc}</p>
        </div>
      </div>
      <div className="lg:w-[20%] w-full flex gap-5 items-center justify-end ">
        <p className="text-sm font-normal">{props.date}</p>
        <button className="bg-transparent flex gap-2 items-center border-[1px] rounded-[10px] lg:px-5 px-3 py-2 lg:py-3  border-[#F99C32]/[22%]  text-sm ">
          <FaTrash className="text-[#E70000] text-sm " /> delete
        </button>
      </div>
    </div>
  );
};

export default NotificationCard;
