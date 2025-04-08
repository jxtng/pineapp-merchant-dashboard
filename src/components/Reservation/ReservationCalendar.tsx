import { classNames } from "@/src/utils/function";
import { useRouter } from "next/navigation";
import { FaPen } from "react-icons/fa6";

const SchedulerComponent = ({
  timeSlots,
  locations,
  events,
  columnLength,
  onClick,
}: {
  timeSlots: any[];
  locations: any[];
  events: any[];
  columnLength: number;
  onClick: (x: Record<string, any>) => void;
}) => {
  const router = useRouter();
  console.log({ events });
  return (
    <section className="w-full overflow-x-auto">
      <table className=" w-full font-poppins border">
        <thead>
          <tr className="border-b ">
            <th className="col-span-1 bg-gray-200 p-2 text-center font-medium">
              Slot
            </th>
            {timeSlots.map((slot, index) => (
              <th
                key={index}
                className="col-span-1 bg-gray-100 font-medium p-2 text-center border-l"
              >
                {slot}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {locations.map((location, rowIndex) => (
            <tr key={rowIndex} className="border-b">
              {/* Location Name */}
              <td className="col-span-1 flex flex-col items-center justify-between p-2 bg-gray-100 text-[#333333]">
                <span className="text-[#6E4C31] line-clamp-2 capitalize">
                  {location?.name.toLowerCase()}
                </span>
                <button
                  type="button"
                  className="text-xs flex gap-2 items-center p-2"
                  onClick={() => onClick(location)}
                >
                  <span>Edit</span> <FaPen />
                </button>
              </td>

              {/* Time Slots */}
              {timeSlots.map((slot, colIndex) => {
                // Check if there is an event for the current time slot and location
                const event = events.find(
                  (e) => e.location === location?.name && e.time === slot
                );

                if (event) {
                  // Determine colSpan based on event duration
                  const colSpan = event.duration;

                  // Render the event and skip subsequent slots based on duration
                  return (
                    <td
                      key={colIndex}
                      colSpan={colSpan}
                      className="border-l p-0"
                    >
                      <div
                        className={classNames(
                          event.status === "reserved"
                            ? "bg-[#008B4D]"
                            : "bg-[#CD7F32]",
                          "text-white rounded-lg p-2 text-xs flex flex-col justify-between h-full cursor-pointer"
                        )}
                        onClick={() => router.push(`reservation/${event.id}`)}
                      >
                        <span>{event.name}</span>
                        <div className="flex items-center gap-2">
                          <svg
                            width="16"
                            height="17"
                            viewBox="0 0 16 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M7 14.8164C7 14.8164 6 14.8164 6 13.8164C6 12.8164 7 9.81641 11 9.81641C15 9.81641 16 12.8164 16 13.8164C16 14.8164 15 14.8164 15 14.8164H7ZM11 8.81641C11.7956 8.81641 12.5587 8.50034 13.1213 7.93773C13.6839 7.37512 14 6.61206 14 5.81641C14 5.02076 13.6839 4.2577 13.1213 3.69509C12.5587 3.13248 11.7956 2.81641 11 2.81641C10.2044 2.81641 9.44129 3.13248 8.87868 3.69509C8.31607 4.2577 8 5.02076 8 5.81641C8 6.61206 8.31607 7.37512 8.87868 7.93773C9.44129 8.50034 10.2044 8.81641 11 8.81641ZM5.216 14.8164C5.06782 14.5042 4.9939 14.1619 5 13.8164C5 12.4614 5.68 11.0664 6.936 10.0964C6.30918 9.90284 5.65598 9.80837 5 9.81641C1 9.81641 0 12.8164 0 13.8164C0 14.8164 1 14.8164 1 14.8164H5.216ZM4.5 8.81641C5.16304 8.81641 5.79893 8.55301 6.26777 8.08417C6.73661 7.61533 7 6.97945 7 6.31641C7 5.65337 6.73661 5.01748 6.26777 4.54864C5.79893 4.0798 5.16304 3.81641 4.5 3.81641C3.83696 3.81641 3.20107 4.0798 2.73223 4.54864C2.26339 5.01748 2 5.65337 2 6.31641C2 6.97945 2.26339 7.61533 2.73223 8.08417C3.20107 8.55301 3.83696 8.81641 4.5 8.81641Z"
                              fill={
                                event.status === "reserved"
                                  ? "#CD7F32"
                                  : "#008B4D"
                              }
                            />
                          </svg>

                          {event.people.toString().padStart(2, "0")}
                        </div>
                      </div>
                    </td>
                  );
                } else {
                  // Check if the current column should be skipped due to a previous event's colSpan
                  const previousEvent = events.find(
                    (e) =>
                      e.location === location?.name &&
                      timeSlots.indexOf(e.time) < colIndex &&
                      timeSlots.indexOf(e.time) + e.duration > colIndex
                  );

                  if (previousEvent) {
                    // Skip rendering this column since it's covered by a previous event
                    return null;
                  } else {
                    // Render empty slot if no event or span conflict
                    return <td key={colIndex} className="border-l h-20"></td>;
                  }
                }
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default SchedulerComponent;
