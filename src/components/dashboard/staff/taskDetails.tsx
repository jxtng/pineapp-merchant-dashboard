"use client";
import { useParams } from "next/navigation";
import Spinner from "../../spinner";
import { useGetTask } from "@/src/hooks/dashboardQueries/taskQueries";

const TaskDetails = () => {
  const params = useParams();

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
        <>{error?.message}</>
      ) : (
        <section className="grid md:grid-cols-3 gap-5 font-poppins">
          <div className="md:col-span-2 space-y-10">
            <div className="space-y-[1.5625rem]">
              <h2 className="font-medium text-[1.5625rem]">Task Details</h2>

              <div className="bg-[#008B4D0A] border border-mid-green rounded-[0.625rem] grid sm:grid-cols-2 gap-5 p-[1.5625rem]">
                <TextItem title="Title" content={data?.title} />
                <TextItem
                  title="User assigned current task"
                  content={data?.staff?.user?.name}
                />
                <TextItem
                  title="Inception Date"
                  content={data?.inception_date}
                />
                <TextItem title="Deadline" content={data?.deadline} />
                {data?.description && (
                  <TextItem title="Description" content={data.description} />
                )}
                <TextItem title="Status" content={data?.status} />
              </div>
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export default TaskDetails;
const TextItem = ({ title, content }: { title: string; content: string }) => {
  return (
    <div className="flex flex-col font-poppins">
      <p className="font-medium text-mid-green text-sm">{title}</p>
      <p className="font-light text-[#333333]">{content}</p>
    </div>
  );
};
