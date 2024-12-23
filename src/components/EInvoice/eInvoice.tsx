import { useState, ChangeEvent } from 'react';
import { MdCreditCard, MdTableChart } from 'react-icons/md';
import { PrimaryInput } from '../inputs/input';
import Select from '../select/select';
import { ChairmanStatCard } from '../statCards/card';
import downloadIcon from '@/src/assets/dashboardIcons/download-circle.svg';
import { useGetInvoices, useGetInvoiceSummary } from '@/src/hooks/dashboardQueries/invoiceQueries';
import useDebounce from '@/src/hooks/useDebounce';
import { formatTimestamp } from '@/src/utils/function';
import Empty from '../Empty';
import Modal, { useModal } from '../modals/modal';
import SelectedItemModal from '../modals/SelectedItemModal';
import Spinner from '../spinner';
import Pagination from '../table/Pagination';
import InvoiceCard from './invoiceCard';
import InvoiceTable from './invoiceTable'; 
import invoiceCardIcon from '../../assets/dashboardIcons/invoiceCardIcon.svg'
import invoiceTableIcon from '../../assets/dashboardIcons/invoiceTableIcon.svg'

const EInvoice = ({ role }: { role: string }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [selected, setSelected] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card'); // State for toggling views
  const { data, isLoading } = useGetInvoices(page + 1, debouncedInputValue);
  const invoiceSummary = useGetInvoiceSummary();

  const stats = [
    {
      amount: invoiceSummary?.data?.summary?.totalSales,  
      tag: 'Total Number of Invoices Generated',
    },
    {
      amount: invoiceSummary?.data?.summary?.totalOrders,
      tag: 'This Month Total e-Invoice Revenue',
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag: 'Last Month Total e-Invoice Revenue',
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag: 'This Year Total e-Invoice Revenue',
    },
  ];

  const handleOpenDetails = (details: any) => {
    setSelected(details);
    openModal();
  };

  const totalPages = Math.ceil(data?.meta?.total / 20);

  // Sample data (if needed for testing or if API data is unavailable)
  const sampleInvoices = [
    {
      customerName: 'Alex Ikwere',
      invoiceDate: '23-11-2024',
      totalSum: '₦55,000',
      paymentStatus: 'Payment Confirmed',
      paymentMethod: 'Transfer',
      invoiceSource: 'Staff ID: Nta023',
      invoiceId: 'EF13425698790',
      invoiceType: 'Product',
    },
    {
      customerName: 'John Doe',
      invoiceDate: '12-11-2024',
      totalSum: '₦25,000',
      paymentStatus: 'Payment Pending',
      paymentMethod: 'Cash',
      invoiceSource: 'Staff ID: Nta024',
      invoiceId: 'EF13425698791',
      invoiceType: 'Reservation',
    },
    {
      customerName: 'Alex Ikwere',
      invoiceDate: '23-11-2024',
      totalSum: '₦55,000',
      paymentStatus: 'Payment Confirmed',
      paymentMethod: 'POS',
      invoiceSource: 'Staff ID: Nta023',
      invoiceId: 'EF13425698790',
      invoiceType: 'Product',
    },
    {
      customerName: 'John Doe',
      invoiceDate: '12-11-2024',
      totalSum: '₦25,000',
      paymentStatus: 'Payment Pending',
      paymentMethod: 'Transfer',
      invoiceSource: 'Staff ID: Nta024',
      invoiceId: 'EF13425698791',
      invoiceType: 'Reservation',
    },
  ];

  const invoices = data?.orders || sampleInvoices;

  return (
    <>
      <article className="space-y-10 xxl:space-y-[3.75rem]">
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <ChairmanStatCard
              key={i}
              tag={stat.tag}
              color={'bg-[#1C6B330D]'}
              currency="₦"
              icon={downloadIcon}
              amount={stat.amount}
              tagColor="text-green"
              date={formatTimestamp(invoiceSummary?.dataUpdatedAt)}
            />
          ))}
        </section>

        <section className="flex max-md:flex-col items-center gap-4">
          <div className="flex-1 w-full relative border-[#008B4D42] bg-[#FFFFF0]">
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

<div className="absolute right-2 top-2 flex items-center gap-1">
  <img
    src={invoiceCardIcon.src}
    alt="Card View"
    className={`cursor-pointer w-5 h-[40px] ${
      viewMode === 'card' ? 'text-[#008B4D]' : 'text-gray-300'
    }`}
    onClick={() => setViewMode('card')}
    style={{
      filter: viewMode === 'card' ? 'brightness(0) saturate(100%) invert(24%) sepia(92%) saturate(553%) hue-rotate(88deg) brightness(87%) contrast(85%)' : 'grayscale(100%)',
    }}
  />
  <img
    src={invoiceTableIcon.src}
    alt="Table View"
    className={`cursor-pointer w-5 h-[40px] ${
      viewMode === 'table' ? 'text-[#008B4D]' : 'text-gray-300'
    }`}
    onClick={() => setViewMode('table')}
    style={{
      filter: viewMode === 'table' ? 'none' : 'grayscale(100%)',
    }}
  />
</div>


          </div>

          <div className="flex max-md:w-full gap-4">
            <div>
              <Select
                name="filter"
                placeholder="Filter By"
                options={[{ label: 'Active', value: 'active' }, { label: 'Deactivated', value: 'deactivated' }]}
                icon={true}
              />
            </div>
          </div>
        </section>

        {isLoading ? (
          <div className="my-4 w-full grid place-items-center">
            <Spinner />
          </div>
        ) : invoices.length === 0 ? (
          <Empty />
        ) : (
          <>
            {viewMode === 'card' ? (
              <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {invoices.map((order: Record<string, any>) => (
                  <InvoiceCard
                    onClick={() => handleOpenDetails(order)}
                    key={order.id || order.invoiceId}
                    role={role}
                    data={order}
                  />
                ))}
              </section>
            ) : (
              <InvoiceTable invoices={sampleInvoices} />
            )}
          </>
        )}

        {totalPages > 1 && (invoices.length >= 20 || page > 0) && (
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
