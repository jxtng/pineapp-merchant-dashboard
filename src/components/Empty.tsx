import { EmptyRecordIcon } from "./SVGAssets";

interface EmptyProps {
  title?: string;
  description?: string;
}

const Empty = ({
  title = "No records found",
  description = "There are no records to display at the moment.",
}: EmptyProps) => {
  return (
    <div className="text-center space-y-2 w-full relative mx-auto py-10 bg-white">
      <EmptyRecordIcon className="mx-auto size-60 max-w-full" />
      <p className="text-md font-semibold">{title}</p>
      <p className="text-sm text-mid-green font-normal">{description}</p>
    </div>
  );
};

export default Empty;
