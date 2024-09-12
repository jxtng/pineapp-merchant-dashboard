import { PrimaryButton } from '@/src/components/button/button';
import Table from '@/src/components/table/Table';
import { products, stores } from '@/src/utils/mockdata';
import { FaAngleLeft } from 'react-icons/fa6';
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
  const detailsToDisplay = secondaryDetails;

  const columns = [
    {
      Header: 'SN',
      accessor: 'sn',
      Cell: (row: any) => <span>{row.id}</span>,
    },
    {
      Header: 'Merchant Name',
      accessor: 'name',
    },
    {
      Header: 'Merchant Category',
      accessor: 'category',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.category}</span>
      ),
    },
    {
      Header: 'EoD Swipe(₦)',
      accessor: 'eod',
      Cell: (row: any) => (
        <span className="text-[#344BFD] font-bold">{row.eod}</span>
      ),
    },
    {
      Header: 'EoW Swipe(₦)',
      accessor: 'eow',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.eow}</span>
      ),
    },
    {
      Header: 'C-TTIN ID',
      accessor: 'tin',
      Cell: (row: any) => <span className="font-bold">{row.tin}</span>,
    },
  ];
  const productColumns = [
    {
      Header: 'SN',
      accessor: 'SN',
    },
    {
      Header: 'Product Category',
      accessor: 'productCategory',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">
          {row.productCategory}
        </span>
      ),
    },
    {
      Header: 'Product Name',
      accessor: 'productName',
      Cell: (row: any) => <span className="font-bold">{row.productName}</span>,
    },
    {
      Header: 'Price(₦)',
      accessor: 'Price',
      Cell: (row: any) => (
        <span className="text-[#344BFD] font-bold">{row.Price}</span>
      ),
    },
    {
      Header: 'Stock Quantity(pcs)',
      accessor: 'stockQuantity',
      Cell: (row: any) => (
        <span className="text-light-green font-bold">{row.stockQuantity}</span>
      ),
    },
    {
      Header: 'Stock Availability',
      accessor: 'stockAvailability',
      Cell: (row: any) => (
        <span
          className={classNames(
            row.stockAvailability.toLowerCase() === 'in stock'
              ? 'text-light-green'
              : 'text-[#D0342C]',
            'font-bold'
          )}
        >
          {row.stockAvailability}
        </span>
      ),
    },
  ];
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
        {view !== 'ai' && (
          <div className="flex items-center gap-4 py-3">
            <PrimaryButton onClick={() => setView('ai')}>
              View XYZ MALL Invoices
            </PrimaryButton>
            <PrimaryButton variant="transparent" onClick={() => setView('ai')}>
              Click to Generate AI Analytics
            </PrimaryButton>
          </div>
        )}
      </div>
      {view === 'ai' ? (
        <GenerativeAi selected={selected} />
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
          </div>
          <section className="mt-10 mb-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl xxl:text-2xl font-medium">
                Inventory Details
              </h3>
              <button
                onClick={() => setView('details')}
                className="text-green cursor-pointer max-md:text-xs hover:text-green/50 ml-auto"
              >
                View More &gt;&gt;&gt;
              </button>
            </div>

            <Table
              headerClasses="bg-[#D0342C] text-white"
              columns={productColumns}
              data={products?.slice(0, 5)}
            />
          </section>

          <div className="mt-10 mb-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl xxl:text-2xl font-medium">
                Transaction History
              </h3>
              <button
                onClick={() => setView('details')}
                className="text-green cursor-pointer max-md:text-xs hover:text-green/50 ml-auto"
              >
                View More &gt;&gt;&gt;
              </button>
            </div>

            <Table columns={columns} data={stores?.slice(0, 5)} />
          </div>
          <StaffView selected={selected} />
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
