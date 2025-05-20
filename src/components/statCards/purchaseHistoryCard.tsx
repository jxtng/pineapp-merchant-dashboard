import outArrow from "@/src/assets/dashboardIcons/outArrow.svg";
import { classNames } from "@/src/utils/function";
import Image from "next/image";

type Props = {
  text?: string;
  text2?: string;
  date?: string;
  time?: string;
  status?: string;
  type?: string;
};

function PurchaseHistoryCard(props: Props) {
  return (
    <div className="flex p-4 border-b justify-between  border-gray flex-row items-start w-full">
      <div className="flex flex-row  items-center gap-6">
        <div className="md:w-16 items-center justify-center flex md:h-16 rounded-md bg-primary/[10%]">
          <Image
            src={outArrow}
            alt=""
            className={classNames(
              props.type === "fund"
                ? "transform rotate-180"
                : "transform rotate-0"
            )}
          />
        </div>
        <div className="flex flex-col gap-1">
          <p className=" font-[400] text-neutral-800">{props.text}</p>

          <p className="text-base font-normal text-neutral-800">
            {props.text2} •{" "}
            <span
              className={classNames(
                "capitalize",
                props.status === "PAID" ? "text-green" : "text-red-600"
              )}
            >
              {props.status?.toLocaleLowerCase()}
            </span>
          </p>
        </div>
      </div>

      <div>
        <p className="text-base font-normal text-neutral-800">
          {new Date(props.date || "").toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "2-digit",
          })}
        </p>
        <p className="text-base font-normal text-neutral-800 text-right">
          {props.time}
        </p>
      </div>
    </div>
  );
}

export default PurchaseHistoryCard;
