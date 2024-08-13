import { ReactNode } from "react";

type Props = {
  data: any[];
  headers: string[];
  renderRow?: (item: any, index: number) => ReactNode;
};

function ReservationCards({ data, headers, renderRow }: Props) {
  const maxColumns = headers.length;
  const columnWidth = 150;

  return (
    <div className="w-full rounded-[10px] lg:p-8 border-[1px] md:p-3 p-2 border-[#008B4D] bg-[#008B4D]/[4%]">
      <div className="overflow-x-scroll">
        <div
          className={`grid gap-x-4 whitespace-nowrap`}
          style={{
            minWidth: `${maxColumns * columnWidth}px`,
            gridTemplateColumns: `repeat(${maxColumns}, ${columnWidth}px)`,
          }}
        >
          {headers?.map((header, i) => (
            <p
              key={i}
              className="text-[14px] leading-[21px] font-[500] text-[#008B4D]"
            >
              {header}
            </p>
          ))}
        </div>
        <div>
          {data.map((item, i) => {
            return (
              <div
                key={i}
                className="grid gap-x-4 whitespace-nowrap"
                style={{
                  minWidth: `${maxColumns * columnWidth}px`,
                  gridTemplateColumns: `repeat(${maxColumns}, ${columnWidth}px)`,
                }}
              >
                {renderRow
                  ? renderRow(item, i)
                  : Object.values(item).map((value, index) => (
                      <p
                        key={index}
                        className="text-[14px] font-[700] leading-[24px]"
                      >
                        {String(value)}
                      </p>
                    ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ReservationCards;
