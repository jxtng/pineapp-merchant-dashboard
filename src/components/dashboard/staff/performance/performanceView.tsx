import React from "react";
import { classNames } from "@/src/utils/function";
import Image from "next/image";
import { BsShare } from "react-icons/bs";
import { FaUser } from "react-icons/fa6";
import { PiDotOutlineFill } from "react-icons/pi";
import StarRating, { ratings } from "./rating";

type Component = React.FC<{ review: any; staff: any }>;

const PerformanceView: Component = ({ review, staff }) => {
  const summaryRating =
    review.metrics.reduce(
      (sum: number, m: { score: number }) => sum + (m?.score ?? 0),
      0
    ) / review.metrics.length || 0;

  return (
    <div className="space-y-8 p-2 sm:p-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <Profile review={review} staff={staff} />
        <button className="p-3 flex gap-2 items-center bg-teal-600/20 hover:bg-teal-600/30 text-teal-600 rounded-md transition-colors duration-300 font-bold">
          <BsShare />
          Share
        </button>
      </div>

      <div className="review-title p-4 rounded-lg bg-teal-600/20 text-center text-teal-600 font-bold">
        {new Date(review.review_start_date).toLocaleString("en-US", {
          month: "long",
          year: "numeric",
        })}{" "}
        -{" "}
        {new Date(review.review_end_date).toLocaleString("en-US", {
          month: "long",
          year: "numeric",
        })}{" "}
        | Staff Performance Review
      </div>

      <div className="grid sm:grid-cols-8 gap-4 sm:[&_.attendance-metrics]:col-span-3 sm:[&_.performance-metrics]:col-span-5 max-sm:text-center">
        <AttendanceMetrics review={review} staff={staff} />
        <PerformanceMetrics review={review} staff={staff} />
      </div>

      {review.next_steps && (
        <div>
          <h3 className="text-lg font-bold mb-2">Next Steps</h3>
          <p className="w-[66ch]">{review.next_steps}</p>
        </div>
      )}

      <h2 className="text-lg font-bold">Overall Performance Rating</h2>

      <div className="summary bg-primary-light/10 border border-primary-light rounded-2xl p-6 mb-4 flex gap-4 items-center justify-center flex-wrap text-xl font-bold tracking-wider">
        <StarRating value={summaryRating} />
        <div className="separator text-3xl">&bull;</div>
        {Math.round(summaryRating * 100) / 100}/5
        <div className="separator text-3xl">&bull;</div>
        <div
          className={classNames(
            "status capitalize",
            ratings[Math.round(summaryRating)].fg
          )}
        >
          {ratings[Math.round(summaryRating)].value.replace(/_/g, " ")}
        </div>
      </div>
    </div>
  );
};

const Profile: Component = ({ staff }) => {
  return (
    <div className="flex gap-4 items-center">
      <div className="image-wrapper relative rounded-full border-2 border-orange-900 size-24 flex justify-center items-center overflow-hidden shrink-0">
        {staff.user.image ? (
          <Image
            src={staff.user.image}
            fill={true}
            alt="Staff Image"
            className="size-full object-cover"
          />
        ) : (
          <FaUser className="size-full pt-1 text-orange-950" />
        )}
      </div>
      <div className="user-info">
        <h2 className="text-xl font-bold text-orange-800">{staff.user.name}</h2>
        <span className="">{staff.staff_id}</span>
        <div className="flex items-center text-sm">
          <span className="text-orange-800 font-semibold capitalize">
            {staff.role}
          </span>
          {staff.is_active && (
            <>
              <span className="span text-4xl text-green-600">
                <PiDotOutlineFill />
              </span>
              <span className="status text-green-600">ACTIVE</span>
            </>
          )}
          {staff.is_on_leave && (
            <>
              <span className="span text-4xl text-red-600">
                <PiDotOutlineFill />
              </span>
              <span className="status text-red-600">ON LEAVE</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const AttendanceMetrics: Component = ({ review }) => {
  const metrics = [
    {
      label: "Date of Review",
      value: new Date(review.review_date).toLocaleString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    },
  ].concat(
    review.attendance.map(
      ({ status, count }: { status: string; count: number }) => ({
        label: status,
        value: count,
      })
    )
  );

  return (
    <div className="attendance-metrics flex flex-col gap-4">
      <h2 className="text-lg font-bold text-teal-600">Attendance Metrics</h2>

      {metrics.map(({ label, value }) => (
        <div key={label} className="metric-item flex flex-col gap-1">
          {label}
          <span className="font-bold">{value}</span>
        </div>
      ))}
    </div>
  );
};

const PerformanceMetrics: Component = ({ review }) => {
  return (
    <div className="performance-metrics flex flex-col gap-4">
      <h2 className="text-lg font-bold text-teal-600">Performance Metrics</h2>

      {review.metrics.map(
        ({
          name,
          score,
          status,
        }: {
          name: string;
          score: number;
          status: string;
        }) => (
          <div key={name} className="metric-item flex flex-col gap-1">
            <span className="flex gap-1 items-center font-semibold">
              <PiDotOutlineFill />
              {name}
            </span>
            <div className="rating flex gap-2 justify-between items-center">
              <div className="flex gap-4 items-center">
                <StarRating value={score} />
                {(score / 5) * 100}%
              </div>
              <div
                className={classNames(
                  "status px-2 py-1 rounded text-sm w-fit text-white",
                  ratings[score].bg
                )}
              >
                {status}
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
export default PerformanceView;
