import Image from "next/image";
import { SmallGraph } from "../SVGAssets";
import { type ReactNode } from "react";
import { classNames } from "@/src/utils/function";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon?: string;
  cta: string | ReactNode;
  graphColor?: "green" | "black";
  status?: "pending" | "paid";
  maxWidth?: string;
}

export const DashboardCard = (props: DashboardCardProps) => {
  const {
    title,
    value,
    icon,
    cta,
    graphColor,
    status,
    maxWidth = "320px",
  } = props;

  return (
    <div
      className="rounded-lg p-4 pb-0 border border-primary-light w-full bg-primary-light/5 text-neutral-800 space-y-5 flex flex-col"
      style={{ maxWidth }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <p className="text-sm font-medium">{title}</p>
          <p className="text-2xl font-semibold">{value.toLocaleString()}</p>
        </div>
        {icon && (
          <div className="bg-neutral-800 size-7 content-center rounded-full">
            <Image
              src={icon}
              alt=""
              width={16}
              height={16}
              className="mx-auto"
            />
          </div>
        )}
      </div>

      <div className="flex items-end justify-between flex-grow gap-2">
        <div className="space-y-4">
          {status && (
            <div className="flex items-center space-x-2">
              <span
                className={classNames(
                  "inline-block w-1.5 h-1.5 rounded-full",
                  status === "pending" ? "bg-orange" : "bg-primary-light"
                )}
              ></span>
              <p className="text-sm capitalize">Status: {status}</p>
            </div>
          )}
          <p className="text-[0.75rem] uppercase pb-1.5">{cta}</p>
        </div>
        <SmallGraph
          className={classNames(
            graphColor === "green" ? "text-primary-light" : "text-neutral-800",
            "flex-shrink-0"
          )}
        />
      </div>
    </div>
  );
};
