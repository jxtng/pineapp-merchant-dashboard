const DetailsOverview = ({
  detailsToDisplay,
  selected,
  primaryDetails,
}: {
  detailsToDisplay: Record<string, any>;
  selected: Record<string, any>;
  primaryDetails: Record<string, any>;
}) => {
  return (
    <header>
      <h2 className="text-green text-xl xxl:text-2xl font-bold">
        Merchant Name: {selected?.name}
      </h2>
      <div className="flex items-end">
        <div className="max-w-[61.9375rem] space-y-6 xxl:space-y-[2.125rem]">
          <h3 className="text-xl xxl:text-2xl font-medium">Primary Details</h3>
          <div className="flex gap-6 flex-col">
            {Object.values(primaryDetails).map((item, i) => (
              <div key={i} className="grid gap-4 md:grid-cols-3">
                {item.map((item: any) => (
                  <div key={item.key} className="flex flex-col">
                    <span className="text-green text-sm xxl:text-xl">
                      {item.key}
                    </span>
                    <span className="font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <h3 className="text-xl xxl:text-2xl font-medium">
            Secondary Details
          </h3>
          <div className="flex gap-6 flex-col">
            {Object.values(detailsToDisplay).map((category, i) => (
              <div key={i} className="grid gap-4 md:grid-cols-3">
                {category.map((item: any) => (
                  <div key={item.key} className="flex flex-col">
                    <span className="text-green text-sm xxl:text-xl">
                      {item.key}
                    </span>
                    <span className="font-bold">{item.value}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DetailsOverview;
