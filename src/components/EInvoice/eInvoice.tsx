import { useState, ChangeEvent, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PrimaryInput } from "../inputs/input";
import { formatTimestamp, classNames } from "@/lib/utils";
import Empty from "../Empty";
import Modal, { useModal } from "../modals/modal";
import SelectedItemModal from "../modals/SelectedItemModal";
import LegacySpinner from "../spinner";
import InvoiceCard from "./invoiceCard";
import InvoiceTable from "./invoiceTable";
import { DashboardCard } from "../statCards/dashboardCard";
import ViewModeSwitch from "../table/ViewModeSwitch";
import {
  invoiceTabMap,
  type InvoiceTabs,
  useGetInvoices,
  useGetInvoiceSummary,
} from "@/hooks/dashboardQueries/invoiceQueries";
import { Pagination } from "@mui/material";

const tabs: { id: InvoiceTabs; icon: React.ReactNode }[] = [
  {
    id: "invoice",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    id: "receipt",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M5 2a2 2 0 00-2 2v14l3.5-2 3.5 2 3.5-2 3.5 2V4a2 2 0 00-2-2H5zm4.707 3.707a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L8.414 9H10a3 3 0 013 3v1a1 1 0 102 0v-1a5 5 0 00-5-5H8.414l1.293-1.293z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    id: "onlineTransaction",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
];

const EInvoice = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const tabParam = (searchParams.get("tab") ?? "invoice") as InvoiceTabs;

  const [activeTab, setActiveTab] = useState<InvoiceTabs>(tabParam);

  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");

  // Get invoices with the appropriate type based on active tab
  const { data, isLoading, error } = useGetInvoices(page + 1, "", activeTab);

  // Get summary with the appropriate type based on active tab
  const invoiceSummary = useGetInvoiceSummary(activeTab);

  // Reset page when switching tabs
  useEffect(() => {
    setPage(0);
  }, [activeTab]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") as InvoiceTabs | null;
      if (tab && tab !== activeTab) {
        setActiveTab(tab);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [activeTab]);

  const stats = [
    {
      amount: invoiceSummary?.data?.summary?.totalOrders,
      tag:
        activeTab === "invoice"
          ? "Total Number of Invoices Generated"
          : activeTab === "receipt"
            ? "Total Number of Receipts Generated"
            : "Total Number of Transaction Invoices",
    },
    {
      amount: invoiceSummary?.data?.summary?.totalSales,
      tag:
        activeTab === "invoice"
          ? "Total e-Invoice Revenue"
          : activeTab === "receipt"
            ? "Total e-Receipt Revenue"
            : "Total Transaction Revenue",
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag:
        activeTab === "invoice"
          ? "Average e-Invoice Value"
          : activeTab === "receipt"
            ? "Average e-Receipt Value"
            : "Average Transaction Value",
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
      invoiceType: invoiceTabMap[activeTab],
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
    <section className="mb-4 flex flex-wrap items-center gap-4">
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
    <section className="flex items-center gap-4 max-md:flex-col">
      <div className="relative w-full flex-1 rounded-md bg-green-50/50">
        <PrimaryInput
          variant="plain"
          type="search"
          placeholder={`Filter by customer name or ID...`}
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
        <div className="my-4 grid w-full place-items-center">
          <LegacySpinner />
        </div>
      );
    }
    if (error) {
      return (
        <div className="my-4 grid w-full place-items-center">
          <p>
            Error fetching {invoiceTabMap[activeTab]}: {error.message}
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
          <section className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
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
        <div className="mx-auto w-full max-w-[90%] rounded-xl bg-neutral-100 p-1.5 shadow-sm">
          <div className="relative grid grid-cols-3 gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={classNames(
                  "relative rounded-lg px-2 py-3 transition-all duration-300",
                  activeTab === tab.id
                    ? "bg-primary font-semibold text-white"
                    : "bg-transparent text-neutral-600 hover:bg-neutral-200/50",
                )}
                onClick={() => router.push(`${pathname}?tab=${tab.id}`)}
              >
                <span className="flex items-center justify-center gap-2">
                  {tab.icon}
                  <span className="max-sm:text-xs md:text-base">
                    {invoiceTabMap[tab.id]}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
        {renderStats()}
        {renderSearchAndViewMode()}
        {renderContent()}
        {totalPages > 1 && (filteredInvoices.length >= 20 || page > 0) && (
          <Pagination
            className="mx-auto my-4 w-fit"
            page={page}
            count={totalPages}
            onChange={(_, page) => setPage(page)}
          />
        )}
      </article>

      <Modal isOpen={isOpen} onClose={closeModal}>
        <SelectedItemModal selected={selectedInvoice} hideTitle />
      </Modal>
    </>
  );
};

export default EInvoice;
