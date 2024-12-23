import Image from "next/image";
import { SmallGraph } from "../SVGAssets";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: string;
  cta: string;
}

export const DashboardCard = (props: DashboardCardProps) => {
  const { title, value, icon, cta } = props;

  return (
    <div className="rounded-lg p-4 pb-0 border border-light-green max-w-72 w-full bg-light-green/5 text-[#333333] space-y-5">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-light">{title}</p>
          <p className="text-lg font-medium">{value}</p>
        </div>
        <div className="bg-[#292C2D] size-7 content-center rounded-full">
          <Image src={icon} alt="" width={16} height={16} className="mx-auto" />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <p className="text-[0.45rem] uppercase pb-1.5">{cta}</p>
        <SmallGraph />
      </div>
    </div>
  );
};
