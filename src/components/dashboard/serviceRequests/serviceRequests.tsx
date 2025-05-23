"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSetAtom } from "jotai";
import { FaPen, FaEye, FaMoneyBillWave } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";

import { ServiceRequestsLayout } from "@/src/components/layouts/serviceRequestsLayout";
import Table from "@/src/components/table/Table";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import ActionDropdown from "../../dropdown/actionDropdown";
import Empty from "../../Empty";
import { ServiceCategoryForm } from "./serviceCategoryForm";
import { NewServiceItemForm } from "./newServiceItemForm";
import SidebarOptions from "../../layouts/sidebarOptions";
import useServiceQueries, {
  useServiceRequests,
} from "@/src/hooks/dashboardQueries/serviceQueries";
import { PrimaryButton } from "../../button/button";
import Spinner from "../../spinner";
import ServiceRequestDetailsModal from "./serviceRequestDetailsModal";
import { usePaystackPopup } from "@/src/hooks/usePaystackPopup";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";
import { usePayment } from "@/src/hooks/usePayment";
import toast from "react-hot-toast";
import { calculateServiceCharge } from "@/src/utils/function";

function ServiceRequests() {
  const router = useRouter();
  // State management
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedService, setSelectedService] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [sidebarContent, setSidebarContent] = useState<React.ReactNode | null>(
    null
  );
  const [sidebarTitle, setSidebarTitle] = useState<string>("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentServiceId, setPaymentServiceId] = useState("");
  const [selectedRequestData, setSelectedRequestData] = useState<any | null>(
    null
  );
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [currentView, setCurrentView] = useState<"services" | "requests">(
    "requests"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(20);
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);
  // Use service queries hooks
  const {
    allServiceCategories,
    allServices,
    deleteService,
    deleteServiceRequest,
  } = useServiceQueries();

  // Use the proper React Query hook for service requests
  const serviceRequestsQuery = useServiceRequests(currentPage, limit);

  // Get data for current view
  const currentData =
    currentView === "services"
      ? allServices.data?.services || []
      : serviceRequestsQuery.data?.requests || [];

  // Loading state
  const isLoading =
    currentView === "services"
      ? allServices.isLoading
      : serviceRequestsQuery.isLoading;

  // Filter service requests based on category and search keyword
  const filteredData = currentData.filter((item: any) => {
    const matchesCategory =
      filterOption === "All" || item.category === filterOption;

    const matchesSearch =
      !searchKeyword ||
      Object.values(item).some(
        (val) =>
          typeof val === "string" &&
          val.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  // Handle editing a service
  const handleEditService = (service: any) => {
    setSelectedService(service);
    setSidebarContent(
      <NewServiceItemForm
        data={service}
        onClose={() => {
          setSelectedService(null);
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle("Edit Service Item");
    setOpenSidebar(true);
  };

  // Handle adding a new service
  const handleAddServiceItem = () => {
    setSidebarContent(
      <NewServiceItemForm
        onClose={() => {
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle("Add New Service Item");
    setOpenSidebar(true);
  };

  // Handle adding a new category
  const handleAddCategory = () => {
    setSidebarContent(
      <ServiceCategoryForm
        onClose={() => {
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle("Add New Service Category");
    setOpenSidebar(true);
  };

  // Handle editing a category
  const handleEditCategory = (category: any) => {
    setSelectedCategory(category);
    setSidebarContent(
      <ServiceCategoryForm
        data={category}
        onClose={() => {
          setSelectedCategory(null);
          setSidebarContent(null);
          setSidebarTitle("");
          setOpenSidebar(false);
        }}
      />
    );
    setSidebarTitle("Edit Service Category");
    setOpenSidebar(true);
  };

  const paystackPopup = usePaystackPopup();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const payment = usePayment();

  // Handle making a payment for a service
  const handleMakePayment = (request: any) => {
    const serviceCharge = calculateServiceCharge(request.total);
    const totalWithServiceCharge = request.total + serviceCharge;
    setSelectedRequest({ ...request, serviceCharge, totalWithServiceCharge });
    setShowConfirmModal(true);
  };

  const confirmPayment = () => {
    if (!selectedRequest) return;
    payment.mutate(
      {
        amount: selectedRequest.totalWithServiceCharge,
        type: "SERVICE_REQUEST",
        request_id: selectedRequest._id,
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          const accessCode = response?.paymentInfo?.data?.access_code;
          if (accessCode) {
            paystackPopup(accessCode, {
              onSuccess: () => {
                serviceRequestsQuery.refetch();
                toast.success("Payment successful");
              },
              onCancel: () => {
                serviceRequestsQuery.refetch();
                toast.error("Payment cancelled");
              },
            });
          } else {
            serviceRequestsQuery.refetch();
          }
        },
        onError: (error: any) => {
          setShowConfirmModal(false);
          toast.error("Payment failed");
        },
      }
    );
  };

  // Handle deleting a service
  const handleDeleteService = async (serviceId: string) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteService.mutateAsync(serviceId);
      } catch (error) {
        console.error("Error deleting service:", error);
      }
    }
  };

  // Effect to watch sidebar state
  useEffect(() => {
    if (!selectedService && !selectedCategory) {
      setSidebarContent(null);
      setSidebarTitle("");
    }
  }, [selectedService, selectedCategory]);

  // Service table data
  const serviceTableData = [
    {
      Header: "Image",
      accessor: "image",
      Cell: (row: any) => (
        <Image
          src={row.image || "/images/shopping-bag.png"}
          width={28}
          height={28}
          alt="Service"
          onError={(e: any) => {
            e.target.src = "/images/shopping-bag.png";
          }}
        />
      ),
    },
    {
      Header: "Service Category",
      accessor: "category",
      Cell: (row: any) => (
        <div>
          <p className="font-bold capitalize">
            {row.category?.name || "Unknown"}
          </p>
        </div>
      ),
    },
    {
      Header: "Service Option",
      accessor: "service_option_name",
      Cell: (row: any) => <p>{row?.service_option?.name || "Unknown"}</p>,
    },
    {
      Header: "Service ID",
      accessor: "service_id",
      Cell: (row: any) => <p>{row.service_id}</p>,
    },
    {
      Header: "Price",
      accessor: "price",
      Cell: (row: any) => <p>₦{row.price?.toLocaleString()}</p>,
    },
    {
      Header: "Delivery Time",
      accessor: "delivery_time",
      Cell: (row: any) => <p>{row.delivery_time}</p>,
    },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <p className={row.availability ? "text-primary" : "text-red-500"}>
          {row.availability ? "Available" : "Unavailable"}
        </p>
      ),
    },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: (row: any) => (
        <ActionDropdown
          options={[
            {
              label: "Edit Service",
              icon: <FaPen />,
              onClick: () => handleEditService(row),
            },
            {
              label: "Delete Service",
              icon: <HiTrash className="text-red-500" />,
              onClick: () => handleDeleteService(row._id),
            },
          ]}
        />
      ),
    },
  ];
  // Handle viewing service request details
  const handleViewRequestDetails = (request: any) => {
    setSelectedRequestData(request);
    setShowDetailsModal(true);
  };

  // Handle deleting a service request
  const handleDeleteServiceRequest = async (requestId: string) => {
    if (
      window.confirm("Are you sure you want to delete this service request?")
    ) {
      try {
        await deleteServiceRequest.mutateAsync(requestId);
      } catch (error) {
        console.error("Error deleting service request:", error);
      }
    }
  };

  // Service requests table data
  const serviceRequestsTableData = [
    {
      Header: "Image",
      accessor: "image",
      Cell: (row: any) => (
        <div className="px-4 py-2 rounded-md bg-white flex justify-center items-center w-fit">
          <Image
            src={
              row?.services?.[0]?.service?.image || "/images/shopping-bag.png"
            }
            width={28}
            height={28}
            alt="Service"
            className="rounded-md object-cover"
            onError={(e: any) => {
              e.target.src = "/images/shopping-bag.png";
            }}
          />
        </div>
      ),
    },
    {
      Header: "Customer Name",
      accessor: "customer.name",
      Cell: (row: any) => <p>{row.customer?.name || "N/A"}</p>,
    },
    {
      Header: "Customer Type",
      accessor: "customer.type",
      Cell: (row: any) => (
        <p className="capitalize">
          {row.customer?.type === "INTERNAL"
            ? "In-house Guest"
            : "Walk-in Customer"}
        </p>
      ),
    },
    {
      Header: "Room",
      accessor: "customer.room",
      Cell: (row: any) => <p>{row.customer?.room || "N/A"}</p>,
    },
    {
      Header: "Status",
      accessor: "status",
      Cell: (row: any) => {
        const status = row.status || "PENDING";
        let statusColor = "text-yellow-600";
        if (
          status === "COMPLETED" ||
          status === "PAID" ||
          status === "CONFIRMED"
        )
          statusColor = "text-primary";
        if (status === "CANCELLED") statusColor = "text-red-500";

        return <p className={statusColor}>{status}</p>;
      },
    },
    {
      Header: "Date",
      accessor: "created_at",
      Cell: (row: any) => <p>{new Date(row.createdAt).toLocaleDateString()}</p>,
    },
    {
      Header: "Actions",
      accessor: "actions",
      Cell: (row: any) => (
        <ActionDropdown
          options={[
            {
              label: "View Details",
              icon: <FaEye className="text-blue-500" />,
              onClick: () => handleViewRequestDetails(row),
            },
            ...(row.payment_status === "PENDING"
              ? [
                  {
                    label: "Make Payment",
                    icon: <FaMoneyBillWave className="text-green-500" />,
                    onClick: () => handleMakePayment(row),
                  },
                ]
              : []),
            {
              label: "Delete Request",
              icon: <HiTrash className="text-red-500" />,
              onClick: () => handleDeleteServiceRequest(row._id),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <div>
      <ServiceRequestsLayout
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
        categories={allServiceCategories.data || []}
        onAddCategory={handleAddCategory}
        onAddServiceItem={handleAddServiceItem}
        onRequestCustomerService={() => {
          router.push("/dashboard/customer-service-request");
        }}
      >
        <div className="mb-4 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <a
                href="/dashboard/service-categories"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                View & Edit Service Categories {">>"}
              </a>
            </div>

            <div className="flex space-x-4">
              <PrimaryButton
                variant={currentView === "requests" ? "green" : "transparent"}
                onClick={() => setCurrentView("requests")}
              >
                Incoming Requests
              </PrimaryButton>

              <PrimaryButton
                variant={currentView === "services" ? "green" : "transparent"}
                onClick={() => setCurrentView("services")}
              >
                Our Service Options
              </PrimaryButton>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold">
              {currentView === "services"
                ? "Services List"
                : "Service Requests"}
            </h2>
            <p className="text-sm text-gray-600">
              {currentView === "services"
                ? "Manage your available services"
                : "View and manage customer service requests"}
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner size="size-12" />
          </div>
        ) : filteredData.length > 0 ? (
          <Table
            headerClasses="bg-transparent text-neutral-800"
            columns={
              currentView === "services"
                ? serviceTableData
                : serviceRequestsTableData
            }
            data={filteredData}
            selectableRows={false}
          />
        ) : (
          <Empty
            title={`No ${
              currentView === "services" ? "services" : "service requests"
            } found`}
            description={
              searchKeyword
                ? `No ${
                    currentView === "services" ? "services" : "service requests"
                  } matching '${searchKeyword}'`
                : `No ${
                    currentView === "services" ? "services" : "service requests"
                  } available for this category`
            }
          />
        )}
      </ServiceRequestsLayout>
      {/* Use standalone SidebarOptions instead of nested inside ServiceRequestsLayout */}
      <SidebarOptions
        title={sidebarTitle}
        onClose={() => {
          // Clear all sidebar-related state when sidebar closes
          setSelectedService(null);
          setSelectedCategory(null);
          setSidebarContent(null);
          setSidebarTitle("");
        }}
      >
        {sidebarContent}
      </SidebarOptions>
      {/* Payment modal */}
      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={selectedRequest?.totalWithServiceCharge || 0}
        loading={payment.isPending}
      />
      {/* Service Request Details Modal */}
      <ServiceRequestDetailsModal
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedRequestData(null);
        }}
        requestData={selectedRequestData}
      />
    </div>
  );
}

export default ServiceRequests;
