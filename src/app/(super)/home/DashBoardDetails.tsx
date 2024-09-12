import { PrimaryButton } from '@/src/components/button/button';
import { FaAngleLeft } from 'react-icons/fa6';
import { useState } from 'react';
import StaffView from './StaffView';
import GenerativeAi from './GenerativeAi';
import DetailsOverview from './DetailsOverview';
import MerchantInventoryList from './MerchantInventoryList';
import MerchantTransactionHistory from './MerchantTransactionHistory';
import EInvoice from '@/src/components/EInvoice/eInvoice';

const DashBoardDetails = ({
  selected,
  setActiveView,
}: {
  selected: Record<string, any>;
  setActiveView: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [view, setView] = useState('main');
  const detailsToDisplay = secondaryDetails;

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
            <PrimaryButton onClick={() => setView('invoice')}>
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
      ) : view === 'staff' ? (
        <StaffView selected={selected} setView={setView} fullView />
      ) : view === 'transaction' ? (
        <MerchantTransactionHistory setView={setView} isMainView />
      ) : view === 'inventory' ? (
        <MerchantInventoryList setView={setView} isMainView />
      ) : view === 'invoice' ? (
        <EInvoice role="super" />
      ) : (
        <>
          <DetailsOverview
            detailsToDisplay={detailsToDisplay}
            primaryDetails={primaryDetails}
            selected={selected}
          />
          <MerchantInventoryList setView={setView} />
          <MerchantTransactionHistory setView={setView} />
          <StaffView selected={selected} setView={setView} />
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
