import { classNames } from "@/src/utils/function";

const Thead = ({ text, className }: { text: string; className?: string }) => {
  return (
    <th
      scope="col"
      className={classNames(
        "text-left font-semibold py-4 px-3 text-sm first-of-type:pl-6  capitalize",
        className ?? "text-gray-900"
      )}
    >
      {text}
    </th>
  );
};

export default Thead;
