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

  const primaryDetails = {
    location: [
      { key: 'location', value: selected?.location },
      { key: 'Business Phone', value: selected?.business_phone },
    ],
    registration: [
      { key: 'CAC Number', value: selected?.cac },
      { key: 'TIN', value: selected?.tin },
      { key: 'C-TTIN ID', value: selected?.tin },
    ],
    businessOwner: [
      { key: 'Business Owners Name', value: selected?.business_owner_name },
      { key: 'Business Owners Phone', value: selected?.phone_number },
      { key: 'Business Owners Address', value: selected?.address },
    ],
  };
  const secondaryDetails = {
    account: selected?.account_details
      ?.map((account: any) => [
        { key: 'Account Name', value: account?.account_name },
        { key: 'Account Number', value: account?.account_number },
        { key: 'Bank', value: account?.bank?.name },
      ])
      ?.flat(),
    business: [
      {
        key: 'Business Working days',
        value: `${selected?.work_period?.day_from} - ${selected?.work_period?.day_to}`,
      },
      {
        key: 'Business Working Hours',
        value: `${selected?.work_period?.open_time} - ${selected?.work_period?.close_time}`,
      },
      { key: 'Number of Employee/Staff', value: selected?.number_of_staff },
    ],
  };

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
              View {selected?.name} Invoices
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
