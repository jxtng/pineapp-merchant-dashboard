import { useState, useEffect, ChangeEvent } from 'react';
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
import invoiceCardIcon from '../../assets/dashboardIcons/invoiceCardIcon.svg';
import invoiceTableIcon from '../../assets/dashboardIcons/invoiceTableIcon.svg';

const EInvoice = ({ role }: { role: string }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const { data, isLoading, error } = useGetInvoices(page + 1, debouncedInputValue);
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
    setSelectedInvoice(details);
    openModal();
  };

  const totalPages = Math.ceil(data?.meta?.total / 20);

  // Map the API data to a format suitable for rendering
  const invoices = data?.orders?.map((order: any) => ({
    customerName: order.customer_name,
    invoiceDate: formatTimestamp(order.date),
    totalSum: `₦${order.total.toLocaleString()}`,
    paymentStatus: order.payment_status,
    paymentMethod: order.payment_method,
    invoiceSource: `${order.reference}`,
    invoiceId: order._id,
    invoiceType: 'Order',
    subTotal: order.sub_total,
    tax: order.tax,
    vat: order.vat,
    transactionId: order.transaction_id,
  })) || [];

  // Filter invoices based on the search query
  const filteredInvoices = invoices.filter((invoice: { customerName: string; }) =>
    invoice.customerName.toLowerCase().includes(debouncedInputValue.toLowerCase())
  );

  useEffect(() => {
    if (debouncedInputValue) {
      console.log('Searching invoices for:', debouncedInputValue);
      console.log('Filtered invoices:', filteredInvoices);
    }
  }, [debouncedInputValue, filteredInvoices]);

  if (error) {
    console.log('Error fetching invoices', error);
  }

  return (
    <>
      <article className="">
        {/* Stats Section */}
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
        {totalPages > 1 && (
          <div className="flex justify-end mt-0 mb-0">
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
          </div>
        )}
        <section className="flex max-md:flex-col items-center gap-4">
          <div className="flex-1 w-full relative rounded-md bg-[#FFFFF0]">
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

          <div className="flex gap-1 items-center">
            <img
              src={invoiceCardIcon.src}
              alt="Card View"
              className={`cursor-pointer w-10 h-[120px] ${
                viewMode === 'card' ? 'text-[#008B4D]' : 'text-gray-300'
              }`}
              onClick={() => { 
                setViewMode('card'); // Switch to card view
                setSelectedInvoice(null); // clear selected data
              }}
              style={{
                filter:
                  viewMode === 'card'
                    ? 'brightness(0) saturate(100%) invert(24%) sepia(92%) saturate(553%) hue-rotate(88deg) brightness(87%) contrast(85%)'
                    : 'grayscale(100%)',
              }}
            />
            <img
              src={invoiceTableIcon.src}
              alt="Table View"
              className={`cursor-pointer w-10 h-[120px] ${
                viewMode === 'table' ? 'text-[#008B4D]' : 'text-gray-300'
              }`}
              onClick={() => {
                setViewMode('table'); // switch to table view
                setSelectedInvoice(null); // Clear selected data
              }}
              style={{
                filter: viewMode === 'table' ? 'none' : 'grayscale(100%)',
              }}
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
          <div className="my-4 w-full grid place-items-center">
            <Spinner />
          </div>
        ) : error ? (
          <div className="my-4 w-full grid place-items-center">
            <p>Error fetching invoices: {error.message}</p>
          </div>
        ) : filteredInvoices.length === 0 ? (
          <Empty />
        ) : (
          <>
            {viewMode === 'card' ? (
              <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredInvoices.map((order: Record<string, any>) => (
                  <InvoiceCard
                    onClick={() => handleOpenDetails(order)}
                    key={order.invoiceId}
                    role={role}
                    data={order}
                  />
                ))}
              </section>
            ) : (
              <InvoiceTable invoices={filteredInvoices} onRowClick={handleOpenDetails} />
            )}
          </>
        )}

        {totalPages > 1 && (filteredInvoices.length >= 20 || page > 0) && (
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        )}
      </article>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <SelectedItemModal selected={selectedInvoice} hideTitle />
      </Modal>
    </>
  );
};

export default EInvoice;
