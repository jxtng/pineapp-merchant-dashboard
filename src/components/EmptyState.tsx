import { BsFolder2Open } from "react-icons/bs";

interface EmptyStateProps {
  title: string;
  description: string;
  buttonText?: string;
  onClick?: () => void;
}

export default function EmptyState({
  title,
  description,
  buttonText,
  onClick,
}: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center py-20 w-full">
      <div className="text-center">
        <BsFolder2Open className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-base font-semibold text-gray-900">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
        {buttonText && onClick && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onClick}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              {buttonText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
