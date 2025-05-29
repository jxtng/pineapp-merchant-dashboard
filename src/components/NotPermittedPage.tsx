import { useRouter } from "next/navigation";
import DashBoardLayout from "@/src/components/layouts/DashBoardLayout";

interface NotPermittedPageProps {
  standalone?: boolean;
  onBack?: () => void;
  useDashboardLayout?: boolean;
}

export default function NotPermittedPage({
  standalone,
  onBack,
  useDashboardLayout = true,
}: NotPermittedPageProps) {
  const content = (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      <div className="max-w-2xl w-full py-6 bg-white rounded-lg shadow-md">
        <div className="px-8 py-6">
          <h2 className="text-2xl font-semibold text-center">
            Access Not Permitted
          </h2>
        </div>
        <div className="space-y-6 px-8 pb-8">
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex items-start gap-3">
            <span className="text-lg">⚠️</span>
            <div>
              <h3 className="font-medium">Permission Required</h3>
              <p>
                You currently don&apos;t have access to this section of the
                dashboard.
              </p>
            </div>
          </div>

          <div className="space-y-6 text-center">
            <p className="text-gray-600 px-4">
              {standalone
                ? "Please contact your administrator to request the necessary permissions."
                : "Please use the sidebar to navigate to sections you have access to, or contact your administrator to request permissions for this section."}
            </p>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                If you believe this is an error, please reach out to your system
                administrator for assistance.
              </p>
            </div>

            {standalone && onBack && (
              <button
                onClick={onBack}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                Go Back
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Return content wrapped in dashboard layout if useDashboardLayout is true
  return useDashboardLayout ? (
    <DashBoardLayout>{content}</DashBoardLayout>
  ) : (
    content
  );
}
