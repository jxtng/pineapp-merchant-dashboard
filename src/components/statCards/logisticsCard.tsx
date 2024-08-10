import logistics2 from "@/src/assets/dashboardIcons/logistics2.png";
import Image from "next/image";

function LogisticsCard({
  logo,
  country,
  location,
}: {
  logo?: any;
  country?: string;
  location?: string;
}) {
  return (
    <div className="flex flex-col bg-[#F5F5F5] w-[199.5px] h-auto   rounded-[12px]">
      <div className="p-[10px] w-full">
        <Image
          src={logo}
          alt="logo"
          className="w-[179.5px] rounded-[10px] h-[165.03px]"
        />
      </div>

      <div className="bg-[#D5E4E4] rounded-b-[12px] p-[10px]">
        <p className="font-[700] text-[8px] text-[#008B4D] leading-[11px]">
          {country}
        </p>
        <p className="text-[#1D1D2B] font-[500] text-[8px] leading-[11px]">
          location: {location}
        </p>
      </div>
    </div>
  );
}

export default LogisticsCard;
