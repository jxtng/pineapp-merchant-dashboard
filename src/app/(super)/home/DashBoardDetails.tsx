import { PrimaryButton } from '@/src/components/button/button';
import { PrimaryInput } from '@/src/components/inputs/input';
import Select from '@/src/components/select/select';
import Table from '@/src/components/table/Table';
import TCell from '@/src/components/table/TCell';
import Thead from '@/src/components/table/Thead';
import { merchantCategories, products, stores } from '@/src/utils/mockdata';
import Image from 'next/image';
import { FaAngleLeft } from 'react-icons/fa6';
import filterIcon from '@/src/assets/dashboardIcons/filter.svg';
import { useState } from 'react';
import StaffView from './StaffView';
import GenerativeAi from './GenerativeAi';
import { classNames } from '@/src/utils/function';

const DashBoardDetails = ({
  selected,
  setActiveView,
}: {
  selected: Record<string, any>;
  setActiveView: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [view, setView] = useState('main');
  const detailsToDisplay =
    view === 'main' ? { account: secondaryDetails.account } : secondaryDetails;

  return (
    <article className="space-y-6 xxl:space-y-[2.125rem]">
      <div className="flex justify-between gap-2 items-center">
        <button
          className="text-[#D0342C] flex items-center"
          onClick={() =>
            view === 'main' ? setActiveView('main') : setView('main')
          }
        >
          <FaAngleLeft /> Go back
        </button>
        {view !== 'ai' && view !== 'staff' && (
          <div>
            <PrimaryButton
              variant="transparent"
              onClick={() =>
                view !== 'main' ? setView('staff') : setView('ai')
              }
            >
              {view === 'main'
                ? 'Click to Generate AI Analytics'
                : 'View XYZ MALL Employees'}
            </PrimaryButton>
          </div>
        )}
      </div>
      {view === 'ai' ? (
        <GenerativeAi selected={selected} />
      ) : view === 'staff' ? (
        <StaffView selected={selected} />
      ) : (
        <>
          <h2 className="text-green text-xl xxl:text-2xl font-bold">
            Merchant Name: {selected?.name}
          </h2>
          <div className="flex items-end">
            <div className="max-w-[61.9375rem] space-y-6 xxl:space-y-[2.125rem]">
              <h3 className="text-xl xxl:text-2xl font-medium">
                Primary Details
              </h3>
              <div className="flex gap-6 flex-col">
                {Object.values(primaryDetails).map((item, i) => (
                  <div key={i} className="grid gap-4 md:grid-cols-3">
                    {item.map((item) => (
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
                    {category.map((item) => (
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
            {view === 'main' && (
              <button
                onClick={() => setView('details')}
                className="text-green cursor-pointer max-md:text-xs hover:text-green/50 ml-auto"
              >
                View More Details
              </button>
            )}
          </div>

          {view === 'details' && (
            <h2 className="text-green text-xl xxl:text-2xl font-bold">
              Product/Service Details
            </h2>
          )}
          <Table
            headerClasses="bg-[#D0342C] text-white"
            headColumns={productheader.map((item) => (
              <Thead key={item} text={item} />
            ))}
            rows={products.map((store, i) => (
              <tr key={store.SN}>
                <TCell>{i + 1}</TCell>
                <TCell>
                  <span className="text-light-green font-bold">
                    {store.productCategory}
                  </span>
                </TCell>
                <TCell>
                  <span className="font-bold">{store.productName}</span>
                </TCell>
                <TCell>
                  <span className="text-[#344BFD] font-bold">
                    {store.Price}
                  </span>
                </TCell>
                <TCell>
                  <span className="text-light-green font-bold">
                    {store.stockQuantity}
                  </span>
                </TCell>
                <TCell>
                  <span
                    className={classNames(
                      store.stockAvailability.toLowerCase() === 'in stock'
                        ? 'text-light-green'
                        : 'text-[#D0342C]',
                      'font-bold'
                    )}
                  >
                    {store.stockAvailability}
                  </span>
                </TCell>
              </tr>
            ))}
          />
          {view === 'main' && (
            <div>
              <h3 className="text-xl xxl:text-2xl font-medium mt-10 mb-6">
                Transaction
              </h3>
              <section className="flex items-center gap-4">
                <div className="flex-1 w-full">
                  <PrimaryInput
                    variant="plain"
                    type="search"
                    placeholder="Search"
                    name="search"
                  />
                </div>
                <div className="">
                  <Select
                    name="merchant"
                    placeholder="Merchant Category"
                    options={merchantCategories}
                    icon={<Image src={filterIcon} alt="filter" />}
                  />
                </div>
              </section>
              <Table
                headColumns={theader.map((item) => (
                  <Thead key={item} text={item} />
                ))}
                rows={stores.map((store, i) => (
                  <tr key={store.id}>
                    <TCell>{i + 1}</TCell>
                    <TCell>{store.name}</TCell>
                    <TCell>
                      <span className="text-light-green font-bold">
                        {store.category}
                      </span>
                    </TCell>
                    <TCell>
                      <span className="text-[#344BFD] font-bold">
                        {store.eod}
                      </span>
                    </TCell>
                    <TCell>
                      <span className="text-light-green font-bold">
                        {store.eow}
                      </span>
                    </TCell>
                    <TCell>
                      <span className="font-bold">{store.tin}</span>
                    </TCell>
                  </tr>
                ))}
              />
            </div>
          )}
        </>
      )}
    </article>
  );
};

export default DashBoardDetails;
const primaryDetails = {
  location: [
    { key: 'location', value: 'Wuse 2, Market, FCT, Abuja' },
    { key: 'Business Phone', value: '2347089665401' },
  ],
  registration: [
    { key: 'CAC Number', value: 'RF29876436788' },
    { key: 'TIN', value: '786453789025' },
    { key: 'C-TTIN ID', value: '1965387024' },
  ],
  businessOwner: [
    { key: 'Business Owners Name', value: 'Edwin Amah' },
    { key: 'Business Owners Phone', value: '2347031597862' },
    { key: 'Business Owners Address', value: 'Life Camp Estate, Abuja' },
  ],
};
const secondaryDetails = {
  account: [
    { key: 'Account Name', value: 'XYZ MALL' },
    { key: 'Account Number', value: '7031597862' },
    { key: 'Bank', value: 'First Bank' },
  ],
  business: [
    { key: 'Business Working days', value: 'Monday-Friday' },
    { key: 'Business Working Hours', value: '9am-12am' },
    { key: 'Number of Employee/Staff', value: '88 Staff' },
  ],
};

const theader = [
  'SN',
  'Merchant Name',
  'Merchant Category',
  'EoD Swipe(₦)',
  'EoW Swipe(₦)',
  'C-TTIN ID',
];

const productheader = [
  'SN',
  'Product Category',
  'Product Name',
  'Price(₦)',
  'Stock Quantity(pcs)',
  'Stock Availability',
];
