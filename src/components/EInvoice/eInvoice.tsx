import Image from 'next/image';
import { PrimaryInput } from '../inputs/input';
import Select from '../select/select';
import { ChairmanStatCard } from '../statCards/card';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import InvoiceCard from './invoiceCard';
import { stores } from '@/src/utils/mockdata';
import Modal, { useModal } from '../modals/modal';
import SelectedItemModal from '../modals/SelectedItemModal';
import { useState } from 'react';
import Pagination from '../table/Pagination';

const EInvoice = ({ role }: { role: string }) => {
  const { openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<any>(null);
  const stats = [
    {
      amount: 109935.9,
      date: '20 June 2024',
      tag: 'Daily Commissions Remittance',
    },
    {
      amount: 7209935.9,
      date: 'June 17th - June 23rd',
      tag: 'Weekly Commissions Remittance',
    },
    {
      amount: 24209935.9,
      date: 'June 2024',
      tag: 'Monthly Commissions Remittance',
    },
  ];
  const handleOpenDetails = (details: any) => {
    setSelected(details);
    openModal();
  };
  return (
    <>
      <article className=" space-y-10 xxl:space-y-[3.75rem]">
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <ChairmanStatCard
              key={i}
              tag={stat.tag}
              currency="₦"
              icon={downloadIcon}
              amount={stat.amount}
              date={stat.date}
            />
          ))}
        </section>
        <section className="flex max-md:flex-col items-center gap-4">
          <div className="flex-1 w-full">
            <PrimaryInput
              variant="plain"
              type="search"
              placeholder="Search"
              name="search"
            />
          </div>
          <div className="flex max-md:w-full gap-4">
            <div>
              <Select
                name="filter"
                placeholder="Filter By"
                options={[
                  { label: 'Active', value: 'active' },
                  { label: 'Deactivated', value: 'deactivated' },
                ]}
                icon={true}
              />
            </div>
          </div>
        </section>
        <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {stores.map((store) => (
            <InvoiceCard
              onClick={() => handleOpenDetails(store)}
              key={store.id}
              role={role}
              data={store}
            />
          ))}
        </section>
        <Pagination page={page} setPage={setPage} totalPages={10} />
      </article>
      <Modal onClose={closeModal}>
        <SelectedItemModal selected={selected} hideTitle />
      </Modal>
    </>
  );
};

export default EInvoice;
