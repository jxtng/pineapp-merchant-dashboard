"use client";
import { useParams, useRouter } from "next/navigation";
import Spinner from "../../spinner";
import { useGetTask } from "@/src/hooks/dashboardQueries/taskQueries";
import { MdOutlineError } from "react-icons/md";
import { IoArrowBack } from "react-icons/io5";
import { formatIsoDate } from "@/src/utils/function";

const TaskDetails = () => {
  const params = useParams();
  const router = useRouter();

  const { data, isError, isLoading, error } = useGetTask(
    params?.taskId as string
  );

  return (
    <article>
      {isLoading ? (
        <>
          <Spinner />
          <span className="sr-only">'Loading...'</span>
        </>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center h-screen">
          <MdOutlineError className="text-red-500 text-6xl mb-4" />
          <h2 className="text-lg font-semibold text-red-500">
            Error retrieving task details
          </h2>
          <details className="mt-2 text-sm">
            <summary className="cursor-pointer text-gray-500 hover:text-gray-700">
              Show error details
            </summary>
            <pre className="mt-2 p-2 bg-gray-50 rounded text-gray-600 overflow-auto">
              {error?.message}
            </pre>
          </details>
        </div>
      ) : (
        <section className="grid md:grid-cols-3 gap-5 font-poppins">
          <div className="md:col-span-2 space-y-10">
            <div className="space-y-[1.5625rem]">
              <div className="flex items-center justify-between">
                <h2 className="font-medium text-[1.5625rem]">Task Details</h2>
                <button
                  onClick={() => router.back()}
                  type="button"
                  className="flex items-center gap-2 px-4 py-2 text-primary hover:bg-primary/5 rounded-lg transition-colors"
                >
                  <IoArrowBack className="text-xl" />
                  <span>Back to Tasks</span>
                </button>
              </div>{" "}
              <div className="bg-white shadow-sm border border-gray-100 rounded-[0.625rem] grid sm:grid-cols-2 gap-6 p-8">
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
      <p className="font-medium text-primary text-sm">{title}</p>
      <p className="font-light text-neutral-800">{content}</p>
    </div>
  );
};
