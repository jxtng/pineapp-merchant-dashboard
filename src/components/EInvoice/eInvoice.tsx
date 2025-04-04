import { useState, useEffect, ChangeEvent, SetStateAction } from "react";
import { MdCreditCard, MdTableChart } from "react-icons/md";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import { ChairmanStatCard } from "../statCards/card";
import downloadIcon from "@/src/assets/dashboardIcons/download-circle.svg";
import {
  useGetInvoices,
  useGetInvoiceSummary,
} from "@/src/hooks/dashboardQueries/invoiceQueries";
import useDebounce from "@/src/hooks/useDebounce";
import { formatTimestamp } from "@/src/utils/function";
import Empty from "../Empty";
import Modal, { useModal } from "../modals/modal";
import SelectedItemModal from "../modals/SelectedItemModal";
import Spinner from "../spinner";
import Pagination from "../table/Pagination";
import InvoiceCard from "./invoiceCard";
import InvoiceTable from "./invoiceTable";
import invoiceCardIcon from "../../assets/dashboardIcons/invoiceCardIcon.svg";
import invoiceTableIcon from "../../assets/dashboardIcons/invoiceTableIcon.svg";
import { DashboardCard } from "../statCards/dashboardCard";
import Image from "next/image";

const EInvoice = ({ role }: { role: string }) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const { data, isLoading, error } = useGetInvoices(
    page + 1,
    debouncedInputValue
  );
  const invoiceSummary = useGetInvoiceSummary();

  const stats = [
    {
      amount: invoiceSummary?.data?.summary?.totalSales,
      tag: "Total Number of Invoices Generated",
    },
    {
      amount: invoiceSummary?.data?.summary?.totalOrders,
      tag: "This Month Total e-Invoice Revenue",
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag: "Last Month Total e-Invoice Revenue",
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag: "This Year Total e-Invoice Revenue",
    },
  ];

  const handleOpenDetails = (details: any) => {
    setSelectedInvoice(details);
    openModal();
  };

  const totalPages = Math.ceil(data?.meta?.total / 20);

  // Map the API data to a format suitable for rendering
  const invoices =
    data?.orders?.map((order: any) => ({
      customerName: order.customer_name,
      invoiceDate: formatTimestamp(order.date),
      totalSum: `₦${order.total.toLocaleString()}`,
      paymentStatus:
        order.payment_status === "payment confirmed"
          ? "Completed"
          : order.payment_status,
      paymentMethod: order.payment_method,
      invoiceSource: `${order.reference}`,
      invoiceId: order._id,
      invoiceType: "Order",
      subTotal: order.sub_total,
      tax: order.tax,
      vat: order.vat,
      transactionId: order.transaction_id,
      items: order.items?.map((item: any) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
    })) || [];

  // Filter invoices based on search query only
  const filteredInvoices = invoices.filter((invoice: any) => {
    if (!invoice) return false;
    return invoice.customerName
      ?.toLowerCase()
      ?.includes(debouncedInputValue.toLowerCase());
  });

  return (
    <>
      <article className="space-y-8">
        <section className="flex items-center mb-4 flex-wrap gap-4">
          {stats.map((stat, i) => (
            <DashboardCard
              key={i}
              title={stat.tag}
              value={stat.amount?.toLocaleString() ?? 0}
              graphColor="green"
              cta={formatTimestamp(invoiceSummary?.dataUpdatedAt)}
              icon="/icons/cash-icon.svg"
            />
          ))}
        </section>

        <section className="flex max-md:flex-col items-center gap-4">
          <div className="flex-1 w-full relative rounded-md bg-[#FFFFF0]">
            <PrimaryInput
              variant="plain"
              type="search"
              placeholder="Search invoice by customer name"
              name="search"
              value={inputValue}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setInputValue(e.target.value)
              }
              disabled={data?.meta?.total === 0}
            />
          </div>

          <div className="flex gap-1 items-center">
            <Image
              src={invoiceCardIcon.src}
              alt="Card View"
              width={20}
              height={20}
              className={`cursor-pointer w-9 h-[90px] ${
                viewMode === "card" ? "text-[#008B4D]" : "text-gray-300"
              }`}
              onClick={() => {
                setViewMode("card");
                setSelectedInvoice(null);
              }}
              style={{
                filter:
                  viewMode === "card"
                    ? "brightness(0) saturate(100%) invert(24%) sepia(92%) saturate(553%) hue-rotate(88deg) brightness(87%) contrast(85%)"
                    : "grayscale(100%)",
              }}
            />
            <Image
              src={invoiceTableIcon.src}
              alt="Table View"
              width={20}
              height={20}
              className={`cursor-pointer w-9 h-[90px] ${
                viewMode === "table" ? "text-[#008B4D]" : "text-gray-300"
              }`}
              onClick={() => {
                setViewMode("table");
                setSelectedInvoice(null);
              }}
              style={{
                filter: viewMode === "table" ? "none" : "grayscale(100%)",
              }}
            />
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
            {viewMode === "card" ? (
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
              <InvoiceTable
                invoices={filteredInvoices}
                onRowClick={handleOpenDetails}
              />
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
