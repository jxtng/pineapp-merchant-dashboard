type Props = {
  className: string;
  data: {
    key: string;
    value: string | number;
  }[];
};

function ReservationCards({ data, className }: Props) {
  return (
    <div className="w-full rounded-[10px] lg:p-8 border-[1px] md:p-3 p-2 border-[#008B4D] bg-[#008B4D]/[4%]">
      <div className="overflow-x-scroll">
        <div className={`grid gap-x-4 whitespace-nowrap ${className}`}>
          {data?.map((item) => (
            <div key={item.key}>
              <p className="text-sm font-medium text-[#008B4D]">{item.key}</p>
              <p className="text-base font-light max-w-[170px]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ReservationCards;
