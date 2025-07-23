import Image from "next/image";
import { SmallGraph } from "../SVGAssets";
import { type ReactNode } from "react";
import { classNames } from "@/src/utils/function";
import { IconType } from "react-icons/lib";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon?: string | IconType;
  cta: ReactNode;
  graphColor?: "green" | "black";
  status?: "pending" | "paid";
  maxWidth?: string;
}

export const DashboardCard = (props: DashboardCardProps) => {
  const {
    title,
    value,
    icon: Icon,
    cta,
    graphColor,
    status,
    maxWidth = "320px",
  } = props;

  return (
    <div
      className="rounded-lg p-4 pb-0 border shadow-md w-full bg-primary-light/5 text-neutral-800 space-y-5 flex"
      style={{ maxWidth }}
    >
      <div className="flex flex-col gap-2 grow pb-2">
        <p className="text-lg">{title}</p>
        <p className="text-2xl font-semibold">{value.toLocaleString()}</p>

        {status && (
          <div className="flex items-center text-sm space-x-2">
            <span
              className={classNames(
                "inline-block w-1.5 h-1.5 rounded-full",
                status === "pending" ? "bg-orange" : "bg-primary-light"
              )}
            ></span>
            <p className="text-sm capitalize">Status: {status}</p>
          </div>
        )}
        <div className="text-sm">{cta}</div>
      </div>

      <div className="flex flex-col items-end relative justify-between gap-2">
        <div className="my-auto">
          {Icon &&
            (typeof Icon === "string" ? (
              <div className="bg-neutral-800 size-7 content-center rounded-full">
                <Image
                  src={Icon}
                  alt=""
                  width={16}
                  height={16}
                  className="mx-auto"
                />
              </div>
            ) : (
              <Icon className="text-primary size-12 md:size-16" />
            ))}
        </div>
        {!Icon && (
          <SmallGraph
            className={classNames(
              graphColor === "green"
                ? "text-primary-light"
                : "text-neutral-800",
              "absolute bottom-0 right-0"
            )}
          />
        )}
      </div>
    </div>
  );
};
