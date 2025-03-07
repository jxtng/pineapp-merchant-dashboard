import Image from "next/image";

function LogisticsCard({
  logo,
  company,
  location,
}: {
  logo?: any;
  company?: string;
  location?: string;
}) {
  return (
    <div className="flex flex-col bg-[#F5F5F5] w-full md:w-[234px] h-auto rounded-xl">
      <div className="p-2.5 w-full">
        <Image
          src={logo}
          alt={`${company} logo`}
          width={180}
          height={165}
          className="rounded-xl"
          style={{ objectFit: "cover", width: "100%", height: "auto" }}
        />
      </div>

      <div className="bg-[#D5E4E4] items-start justify-start text-start rounded-b-xl p-2.5">
        <p className="font-bold text-md text-[#008B4D]">{company}</p>
        <p className="text-[#1D1D2B] font-medium text-sm">{location}</p>
      </div>
    </div>
  );
}

export default LogisticsCard;
