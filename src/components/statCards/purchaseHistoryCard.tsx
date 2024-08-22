import outArrow from "@/src/assets/dashboardIcons/outArrow.svg";
import Image from "next/image";
type Props = { text?: string; text2?: string; date?: string; time?: string };

function PurchaseHistoryCard(props: Props) {
  return (
    <div className="flex p-4 border-b-[1px] justify-between  border-black flex-row items-start w-full">
      <div className="flex flex-row  items-center gap-2">
        <div className="md:w-[65px] items-center justify-center flex md:h-[65px]  rounded-[5px] bg-[#F99C321A]/[10%]">
          <Image src={outArrow} alt="" />
        </div>
        <div className="flex flex-col">
          <p className=" font-[400] text-[#333333]  ">{props.text}</p>
          <p className="text-base font-normal text-[#333333]">{props.text2}</p>
        </div>
      </div>
      <div >
        <p className="text-base font-normal text-[#333333]">{props.date}</p>
        <p className="text-base font-normal text-[#333333]">{props.time}</p>
      </div>
    </div>
  );
}

export default PurchaseHistoryCard;
