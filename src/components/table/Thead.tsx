import { type ReactNode } from "react";
import { classNames } from "@/src/utils/function";

const Thead = ({
  text,
  className,
  children,
}: {
  text?: string;
  className?: string;
  children?: ReactNode;
}) => {
  return (
    <th
      scope="col"
      className={classNames(
        "text-left font-medium py-4 px-3 text-sm first-of-type:pl-6 capitalize text-black",
        className ?? ""
      )}
    >
      <div className="w-fit">{text ?? children}</div>
    </th>
  );
};

export default Thead;
