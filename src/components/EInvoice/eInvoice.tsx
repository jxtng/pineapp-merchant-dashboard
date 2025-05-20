import { useState, ChangeEvent, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isOpen, openModal, closeModal } = useModal();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const tabParam = searchParams.get("tab") as
    | "invoice"
    | "receipt"
    | "third-party"
    | null;
  const [activeTab, setActiveTab] = useState<
    "invoice" | "receipt" | "third-party"
  >(tabParam || "invoice");

  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  // Get invoices with the appropriate type based on active tab
  const { data, isLoading, error } = useGetInvoices(
    page + 1,
    "",
    activeTab === "invoice"
      ? "INVOICE"
      : activeTab === "receipt"
      ? "RECEIPT"
      : "THIRD_PARTY"
  );

  // Get summary with the appropriate type based on active tab
  const invoiceSummary = useGetInvoiceSummary(
    activeTab === "invoice"
      ? "INVOICE"
      : activeTab === "receipt"
      ? "RECEIPT"
      : "THIRD_PARTY"
  ); // Reset page when switching tabs
  useEffect(() => {
    setPage(0);
  }, [activeTab]);

  // Sync with URL params on initial load and when URL changes
  useEffect(() => {
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [tabParam, activeTab]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") as
        | "invoice"
        | "receipt"
        | "third-party"
        | null;
      if (tab && tab !== activeTab) {
        setActiveTab(tab);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [activeTab]); // Update URL when tab changes
  const handleTabChange = (tab: "invoice" | "receipt" | "third-party") => {
    // Update state first to avoid flickering
    setActiveTab(tab);
    // Then update URL without refreshing the page
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.pushState({}, "", url);
  };

  const stats = [
    {
      amount: invoiceSummary?.data?.summary?.totalOrders,
      tag:
        activeTab === "invoice"
          ? "Total Number of Invoices Generated"
          : activeTab === "receipt"
          ? "Total Number of Receipts Generated"
          : "Total Number of Third Party Invoices",
    },
    {
      amount: invoiceSummary?.data?.summary?.totalSales,
      tag:
        activeTab === "invoice"
          ? "Total e-Invoice Revenue"
          : activeTab === "receipt"
          ? "Total e-Receipt Revenue"
          : "Total Third Party Revenue",
    },
    {
      amount: invoiceSummary?.data?.summary?.averageOrderValue,
      tag:
        activeTab === "invoice"
          ? "Average e-Invoice Value"
          : activeTab === "receipt"
          ? "Average e-Receipt Value"
          : "Average Third Party Value",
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
      invoiceType:
        activeTab === "invoice"
          ? "Invoice"
          : activeTab === "receipt"
          ? "Receipt"
          : "Third Party",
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
            activeTab === "invoice"
              ? "invoice"
              : activeTab === "receipt"
              ? "receipt"
              : "third party invoice"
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
            Error fetching{" "}
            {activeTab === "invoice"
              ? "invoices"
              : activeTab === "receipt"
              ? "receipts"
              : "third party invoices"}
            : {error.message}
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
        <div className="w-full max-w-[90%] mx-auto bg-neutral-100 p-1.5 rounded-xl shadow-sm">
          <div className="grid grid-cols-3 relative">
            <button
              type="button"
              className={classNames(
                "relative py-3 px-2 transition-all duration-300 rounded-lg",
                activeTab === "invoice"
                  ? "bg-primary text-white font-semibold"
                  : "bg-transparent text-neutral-600 hover:bg-neutral-200/50"
              )}
              onClick={() => handleTabChange("invoice")}
            >
              <span className="flex items-center justify-center gap-2">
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
                <span className="max-sm:text-xs md:text-base">E-Invoice</span>
              </span>
            </button>
            <button
              type="button"
              className={classNames(
                "relative py-3 px-2 transition-all duration-300 rounded-lg",
                activeTab === "receipt"
                  ? "bg-primary text-white font-semibold"
                  : "bg-transparent text-neutral-600 hover:bg-neutral-200/50"
              )}
              onClick={() => handleTabChange("receipt")}
            >
              <span className="flex items-center justify-center gap-2">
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
                <span className="max-sm:text-xs md:text-base">E-Receipt</span>
              </span>
            </button>
            <button
              type="button"
              className={classNames(
                "relative py-3 px-2 transition-all duration-300 rounded-lg",
                activeTab === "third-party"
                  ? "bg-primary text-white font-semibold"
                  : "bg-transparent text-neutral-600 hover:bg-neutral-200/50"
              )}
              onClick={() => handleTabChange("third-party")}
            >
              <span className="flex items-center justify-center gap-2">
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
                <span className="max-sm:text-xs md:text-base">Third Party</span>
              </span>
            </button>
          </div>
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
