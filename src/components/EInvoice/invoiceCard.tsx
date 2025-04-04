import invoiceImg from "@/src/assets/invoice.svg";
import { classNames } from "@/src/utils/function";
import Image from "next/image";

const InvoiceCard = ({
  role,
  data,
  onClick,
}: {
  role: string;
  data: Record<string, any>;
  onClick?: () => void;
}) => {
  return (
    <div
      onClick={() => (onClick ? onClick() : null)}
      className="min-h-[12.6775rem] rounded-[1.2094rem] overflow-hidden cursor-pointer"
    >
      <Image src={invoiceImg} alt="invoice" className="w-full" />
      <div
        className={classNames(
          role === "super" ? "bg-[#D0342C]" : "bg-[#008B4D]",
          "py-[0.6669rem] px-[1.2125rem] text-white tracking-[0.5%] flex flex-col h-full"
        )}
      >
        <span className="font-semibold truncate">
          {data?.invoiceId} -{" "}
          <span className="font-light">{data?.customerName}</span>
        </span>
        {/* <span className="text-sm font-medium font-light">C-TTIN - {data?.invoiceSource}</span> */}
        <span className="text-xs font-light py-2">{data?.invoiceDate}</span>
      </div>
    </div>
  );
};

export default InvoiceCard;
