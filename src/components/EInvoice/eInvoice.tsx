import { useState, ChangeEvent, useEffect } from "react";
import { PrimaryInput } from "../inputs/input";
import useDebounce from "@/src/hooks/useDebounce";
import { formatTimestamp, classNames } from "@/src/utils/function";
import Empty from "../Empty";
import Modal, { useModal } from "../modals/modal";
import SelectedItemModal from "../modals/SelectedItemModal";
import Spinner from "../spinner";
import Pagination from "../table/Pagination";
import InvoiceCard from "./invoiceCard";
import InvoiceTable from "./invoiceTable";
import { DashboardCard } from "../statCards/dashboardCard";
import ViewModeSwitch from "../table/ViewModeSwitch";
import {
  useGetInvoices,
  useGetInvoiceSummary,
} from "@/src/hooks/dashboardQueries/invoiceQueries";

const EInvoice = () => {
  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [activeTab, setActiveTab] = useState<"invoice" | "receipt">("invoice");
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");

  // Get invoices with the appropriate type based on active tab
  const { data, isLoading, error } = useGetInvoices(
    page + 1,
    "",
    activeTab === "invoice" ? "INVOICE" : "RECEIPT"
  );

  // Get summary with the appropriate type based on active tab
  const invoiceSummary = useGetInvoiceSummary(
    activeTab === "invoice" ? "INVOICE" : "RECEIPT"
  );

  // Reset page when switching tabs
  useEffect(() => {
    setPage(0);
  }, [activeTab]);

  const stats = [
    {
      amount: invoiceSummary?.data?.summary?.totalOrders,
      tag:
        activeTab === "invoice"
          ? "Total Number of Invoices Generated"
          : "Total Number of Receipts Generated",
    },
    {
      amount: invoiceSummary?.data?.summary?.totalSales,
      tag:
        activeTab === "invoice"
          ? "Total e-Invoice Revenue"
          : "Total e-Receipt Revenue",
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag:
        activeTab === "invoice"
          ? "Average e-Invoice Value"
          : "Average e-Receipt Value",
    },
    {
      amount: invoiceSummary?.data?.summary?.stats?.completed || 0,
      tag:
        activeTab === "invoice"
          ? "Completed e-Invoices"
          : "Completed e-Receipts",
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
      customerName:
        order.customer_name ||
        order.customer_email ||
        order.customer_phone ||
        "No name provided",
      invoiceDate: formatTimestamp(order.date),
      totalSum: `₦${order.total.toLocaleString()}`,
      paymentStatus:
        order.payment_status === "payment confirmed"
          ? "Completed"
          : order.payment_status,
      paymentMethod: order.payment_method,
      invoiceSource: `${order.reference}`,
      invoiceId: order._id,
      invoiceType: activeTab === "invoice" ? "Invoice" : "Receipt",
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

  const filteredInvoices = invoices.filter((invoice: any) => {
    if (!invoice) return false;
    const searchTerm = inputValue.toLowerCase();
    return (
      invoice.customerName?.toLowerCase()?.includes(searchTerm) ||
      invoice.invoiceId?.toLowerCase()?.includes(searchTerm) ||
      invoice.invoiceSource?.toLowerCase()?.includes(searchTerm)
    );
  });

  const renderStats = () => (
    <section className="flex items-center mb-4 flex-wrap gap-4">
      {stats.map((stat, i) => (
        <DashboardCard
          key={i}
          title={stat.tag}
          value={stat.amount?.toLocaleString() ?? 0}
          graphColor="green"
          cta={""}
          icon="/icons/cash-icon.svg"
        />
      ))}
    </section>
  );

  const renderSearchAndViewMode = () => (
    <section className="flex max-md:flex-col items-center gap-4">
      <div className="flex-1 w-full relative rounded-md bg-green-50/50">
        <PrimaryInput
          variant="plain"
          type="search"
          placeholder={`Search ${
            activeTab === "invoice" ? "invoice" : "receipt"
          } by customer name or ID...`}
          name="search"
          value={inputValue}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setInputValue(e.target.value)
          }
          disabled={data?.meta?.total === 0}
        />
      </div>

      <ViewModeSwitch
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onClear={() => setSelectedInvoice(null)}
      />
    </section>
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="my-4 w-full grid place-items-center">
          <Spinner />
        </div>
      );
    }

    if (error) {
      return (
        <div className="my-4 w-full grid place-items-center">
          <p>
            Error fetching {activeTab === "invoice" ? "invoices" : "receipts"}:{" "}
            {error.message}
          </p>
        </div>
      );
    }

    if (filteredInvoices.length === 0) {
      return <Empty />;
    }

    return (
      <>
        {viewMode === "card" ? (
          <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredInvoices.map((order: Record<string, any>) => (
              <InvoiceCard
                onClick={() => handleOpenDetails(order)}
                key={order.invoiceId}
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
    );
  };

  return (
    <>
      <article className="space-y-8">
        <div className="w-full max-w-[90%] mx-auto flex sm:h-12 xxl:h-[4.4063rem] rounded-[0.7831rem] overflow-hidden">
          <button
            type="button"
            className={classNames(
              activeTab === "invoice"
                ? "bg-[#008B4D] text-white"
                : "bg-[#8585851C] text-[#ADAFB5]",
              "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
            )}
            onClick={() => setActiveTab("invoice")}
          >
            E-Invoice
          </button>
          <button
            type="button"
            className={classNames(
              activeTab === "receipt"
                ? "bg-[#008B4D] text-white"
                : "bg-[#8585851C] text-[#ADAFB5]",
              "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
            )}
            onClick={() => setActiveTab("receipt")}
          >
            E-Receipt
          </button>
        </div>

        {renderStats()}
        {renderSearchAndViewMode()}
        {renderContent()}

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
