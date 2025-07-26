import { type ReactNode } from "react";
import { classNames } from "@/lib/utils";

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
        "font-medium py-4 px-3 text-sm first-of-type:pl-6 capitalize text-neutral-800 text-left",
        className ?? ""
      )}
    >
      {text ?? children}
    </th>
  );
};

export default Thead;
