"use client";
import { useParams, useRouter } from "next/navigation";
import LegacySpinner from "../../spinner";
import { useGetTask } from "@/hooks/dashboardQueries/taskQueries";
import { MdOutlineError } from "react-icons/md";
import { IoArrowBack } from "react-icons/io5";
import { formatIsoDate } from "@/lib/utils";

const TaskDetails = () => {
  const params = useParams();
  const router = useRouter();

  const { data, isError, isLoading, error } = useGetTask(
    params?.taskId as string,
  );

  return (
    <article>
      {isLoading ? (
        <>
          <LegacySpinner />
          <span className="sr-only">'Loading...'</span>
        </>
      ) : isError ? (
        <div className="flex h-screen flex-col items-center justify-center">
          <MdOutlineError className="mb-4 text-6xl text-red-500" />
          <h2 className="text-lg font-semibold text-red-500">
            Error retrieving task details
          </h2>
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer text-gray-500 hover:text-gray-700">
              Show error details
            </summary>
            <pre className="mt-2 overflow-auto rounded bg-gray-50 p-2 text-gray-600">
              {error?.message}
            </pre>
          </details>
        </div>
      ) : (
        <section className="grid gap-5 font-poppins md:grid-cols-3">
          <div className="space-y-10 md:col-span-2">
            <div className="space-y-6.25">
              <div className="flex items-center justify-between">
                <h2 className="text-[1.5625rem] font-medium">Task Details</h2>
                <button
                  onClick={() => router.back()}
                  type="button"
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-primary transition-colors hover:bg-primary/5"
                >
                  <IoArrowBack className="text-xl" />
                  <span>Back to Tasks</span>
                </button>
              </div>{" "}
              <div className="grid gap-6 rounded-[0.625rem] border border-gray-100 bg-white p-8 shadow-sm sm:grid-cols-2">
                <TextItem
                  title="Title"
                  content={data?.task?.title}
                  className="col-span-2"
                />
                <TextItem
                  title="Assigned To"
                  content={data?.task?.staff?.name}
                />{" "}
                <TextItem
                  title="Inception Date"
                  content={formatIsoDate(data?.task?.inception_date)}
                  className="border-t pt-6"
                />
                <TextItem
                  title="Deadline"
                  content={formatIsoDate(data?.task?.deadline)}
                  className="border-t pt-6"
                />
                <TextItem
                  title="Status"
                  content={data?.task?.status}
                  className={`col-span-2 border-t pt-6 ${
                    data?.task?.status?.toLowerCase() === "completed"
                      ? "text-green-600"
                      : data?.task?.status?.toLowerCase() === "pending"
                        ? "text-yellow-600"
                        : "text-primary"
                  }`}
                />
                {data?.task?.description && (
                  <TextItem
                    title="Description"
                    content={data.task?.description}
                    className="col-span-2 border-t pt-6"
                  />
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default TaskDetails;
const TextItem = ({
  title,
  content,
  className = "",
}: {
  title: string;
  content: string;
  className?: string;
}) => {
  return (
    <div className={`flex flex-col font-poppins ${className}`}>
      <p className="text-sm font-medium text-primary">{title}</p>
      <p className="font-light text-neutral-800">{content}</p>
    </div>
  );
};
