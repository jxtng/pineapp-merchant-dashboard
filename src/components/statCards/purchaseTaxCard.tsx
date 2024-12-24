import { stIcons } from "@/src/assets/icons";
import { IoShieldCheckmarkSharp } from "react-icons/io5";
import { PrimaryButton } from "../button/button";
import { FaArrowRight } from "react-icons/fa6";

type Props = {
  text?: string;
  text2?: string;
  date?: string;
  time?: string;
  isPaid?: boolean;
  callback: () => void;
  cta: string;
};

function PurchaseTaxCard(props: Props) {
  return (
    <div className="md:flex max-md:space-y-7 p-4 border-b-[1px] justify-between gap-2 border-black w-full">
      <div className="flex items-center gap-9">
        <div className="md:w-[65px] items-center justify-center flex md:h-[65px]">
          {props.isPaid ? stIcons["paid"]() : stIcons["unPaid"]()}
        </div>
        <div className="flex flex-col">
          <p className="text-black">{props.text}</p>
          <p className="text-base font-extrabold text-mid-green">
            {props.text2}
          </p>
        </div>
      </div>

      <div className="flex items-center md:justify-center flex-1 max-w-[200px]">
        {props.isPaid ? (
          <p className="text-base font-extrabold flex items-center text-mid-green">
            Paid <IoShieldCheckmarkSharp className="opacity-40" />
          </p>
        ) : (
          <PrimaryButton onClick={props.callback}>
            <span className="flex items-center justify-center text-sm gap-2">
              {props.cta} <FaArrowRight size={16} />
            </span>
          </PrimaryButton>
        )}
      </div>
    </div>
  );
}

export default PurchaseTaxCard;
