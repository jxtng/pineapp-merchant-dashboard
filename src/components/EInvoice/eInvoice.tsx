import { PrimaryInput } from '../inputs/input';
import Select from '../select/select';
import { ChairmanStatCard } from '../statCards/card';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';

import InvoiceCard from './invoiceCard';
import Modal, { useModal } from '../modals/modal';
import SelectedItemModal from '../modals/SelectedItemModal';
import { ChangeEvent, useState } from 'react';
import Pagination from '../table/Pagination';
import useDebounce from '@/src/hooks/useDebounce';
import {
  useGetInvoiceSummary,
  useGetInvoices,
} from '@/src/hooks/dashboardQueries/invoiceQueries';
import Empty from '../Empty';
import Spinner from '../spinner';

const EInvoice = ({ role }: { role: string }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [selected, setSelected] = useState<any>(null);
  const { data, isLoading } = useGetInvoices(page + 1, debouncedInputValue);
  const invoiceSummary = useGetInvoiceSummary();
  console.log({ invoiceSummary });
  const stats = [
    {
      amount: invoiceSummary?.data?.summary?.totalSales,

      tag: 'Total Sales',
    },
    {
      amount: invoiceSummary?.data?.summary?.totalOrders,

      tag: 'Total Orders',
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,

      tag: 'Average Order Value',
    },
  ];
  const handleOpenDetails = (details: any) => {
    setSelected(details);
    openModal();
  };
  const totalPages = Math.ceil(data?.meta?.total / 20);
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
              value={inputValue}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setInputValue(e.target.value)
              }
              disabled={data?.meta?.total === 0}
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
        {isLoading ? (
          <div className="my-4 w-full grid place-items-center ">
            <Spinner />
          </div>
        ) : data?.orders?.length === 0 ? (
          <Empty />
        ) : (
          <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {data?.orders?.map((order: Record<string, any>) => (
              <InvoiceCard
                onClick={() => handleOpenDetails(order)}
                key={order.id}
                role={role}
                data={order}
              />
            ))}
          </section>
        )}
        {totalPages > 1 &&
          ((data?.orders?.length >= 20 && page === 0) || page > 0) && (
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          )}
      </article>
      <Modal isOpen={isOpen} onClose={closeModal}>
        <SelectedItemModal selected={selected} hideTitle />
      </Modal>
    </>
  );
};

export default EInvoice;
