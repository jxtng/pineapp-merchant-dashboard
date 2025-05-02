"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSetAtom } from "jotai";
import { FaPen, FaCreditCard } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";

import { ServiceRequestsLayout } from "@/src/components/layouts/serviceRequestsLayout";
import Table from "@/src/components/table/Table";
import {
  serviceCategories,
  serviceRequests,
  ServiceRequest,
} from "@/src/mocks/serviceRequestsMock";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import ActionDropdown from "../../dropdown/actionDropdown";
import Empty from "../../Empty";
import { ServiceCategoryForm } from "./serviceCategoryForm";
import { NewServiceItemForm } from "./newServiceItemForm";
import SidebarOptions from "../../layouts/sidebarOptions";
import { SuccessfulPaymentModal } from "../../modals/successfulPaymentModal";

function ServiceRequests() {
  const router = useRouter();
  // State management
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedService, setSelectedService] = useState<ServiceRequest | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [sidebarContent, setSidebarContent] = useState<React.ReactNode | null>(
    null
  );
  const [sidebarTitle, setSidebarTitle] = useState<string>("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentServiceId, setPaymentServiceId] = useState("");
  const setOpenSidebar = useSetAtom(sidebarOptionAtom);

  // Filter service requests based on category and search keyword
  const filteredRequests = serviceRequests.filter((request) => {
    const matchesCategory =
      filterOption === "All" || request.category === filterOption;

    const matchesSearch =
      searchKeyword === "" ||
      request.serviceId.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      request.category.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      request.option.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      request.description.toLowerCase().includes(searchKeyword.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Handle editing a service request
  const handleEditService = (service: ServiceRequest) => {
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

  // Handle adding a new service request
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

  // Handle making a payment for a service
  const handleMakePayment = (serviceId: string) => {
    setPaymentServiceId(serviceId);
    setShowPaymentModal(true);
  };

  // Effect to watch sidebar state
  useEffect(() => {
    if (!selectedService && !selectedCategory) {
      setSidebarContent(null);
      setSidebarTitle("");
    }
  }, [selectedService, selectedCategory]);

  // Table data
  const tableData = [
    {
      Header: "Image",
      accessor: "image",
      Cell: (row: any) => (
        <div className="px-4 py-2 rounded-md bg-white flex justify-center items-center w-fit">
          <Image
            src={row.image || "/images/shopping-bag.png"}
            width={28}
            height={28}
            alt="Category"
            className="rounded-md object-cover"
            onError={(e: any) => {
              e.target.src = "/images/shopping-bag.png";
            }}
          />
        </div>
      ),
    },
    {
      Header: "Service Category",
      accessor: "category",
      Cell: (row: any) => {
        // Find the category to get the description
        const categoryInfo = serviceCategories.find(
          (c) => c.name === row.category
        );
        return (
          <div>
            <p className="font-bold capitalize">{row.category}</p>
            <p className="text-gray-500 text-sm">
              {categoryInfo?.description || ""}
            </p>
          </div>
        );
      },
    },
    {
      Header: "Service Option",
      accessor: "option",
      Cell: (row: any) => <p>{row.option}</p>,
    },
    {
      Header: "Service ID",
      accessor: "serviceId",
      Cell: (row: any) => <p>{row.serviceId}</p>,
    },
    {
      Header: "Price Per Item",
      accessor: "price",
      Cell: (row: any) => <p>₦{row.price.toLocaleString()}</p>,
    },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <p className={row.availability ? "text-[#008B4D]" : "text-red-500"}>
          {row.availability ? "Available" : "Unavailable"}
        </p>
      ),
    },
    {
      Header: "Payment Status",
      accessor: "paymentStatus",
      Cell: (row: any) => (
        <p
          className={
            row.paymentStatus === "paid" ? "text-[#008B4D]" : "text-yellow-600"
          }
        >
          {row.paymentStatus === "paid"
            ? "Paid"
            : row.paymentStatus === "pending"
            ? "Pending"
            : "Not Paid"}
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
            ...(row.paymentStatus !== "paid"
              ? [
                  {
                    label: "Make Payment",
                    icon: <FaCreditCard className="text-[#008B4D]" />,
                    onClick: () => handleMakePayment(row.serviceId),
                  },
                ]
              : []),
            {
              label: "Delete Service",
              icon: <HiTrash className="text-red-500" />,
              onClick: () => {
                // In a real app, this would delete the service
                alert(`Delete service: ${row.serviceId}`);
              },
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
        categories={serviceCategories}
        onAddCategory={handleAddCategory}
        onAddServiceItem={handleAddServiceItem}
        onRequestCustomerService={() => {
          router.push("/admin/customer-service-request");
        }}
      >
        <div className="mb-4 flex justify-between items-center">
          <div className="flex gap-4">
            <a
              href="/admin/service-categories"
              className="inline-flex items-center gap-2 text-[#008B4D] font-medium hover:underline"
            >
              View & Edit Service Categories {">>"}
            </a>
          </div>
        </div>

        {filteredRequests.length > 0 ? (
          <Table
            headerClasses="bg-transparent text-black"
            columns={tableData}
            data={filteredRequests}
            selectableRows={false}
          />
        ) : (
          <Empty
            title="No service requests found"
            description={
              searchKeyword
                ? `No service requests matching '${searchKeyword}'`
                : "No service requests available for this category"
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
      <SuccessfulPaymentModal
        isOpen={showPaymentModal}
        onClose={() => {
          setShowPaymentModal(false);
        }}
        paymentUrl={`https://payment.example.com/service-payment/${Math.random()
          .toString(36)
          .substring(2, 15)}`}
        message="Please complete the payment for this service request."
        successMessage="After completing your payment, please return to this page and refresh to see your updated payment status."
      />
    </div>
  );
}

export default ServiceRequests;
