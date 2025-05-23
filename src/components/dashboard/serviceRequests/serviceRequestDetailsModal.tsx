import React from "react";
import Modal from "../../modals/modal";
import Image from "next/image";
import {
  formatCurrency,
  formatIsoDate,
  calculateServiceCharge,
} from "@/src/utils/function";
import ServiceChargeTooltip from "../../ServiceChargeTooltip";

interface ServiceRequestDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  requestData: any;
}

const ServiceRequestDetailsModal: React.FC<ServiceRequestDetailsModalProps> = ({
  isOpen,
  onClose,
  requestData,
}) => {
  if (!requestData) return null;
  // Use the formatIsoDate function from utils

  // Determine status color
  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "CONFIRMED":
      case "PAID":
        return "text-primary";
      case "COMPLETED":
        return "text-green-600";
      case "PENDING":
        return "text-yellow-600";
      case "CANCELLED":
        return "text-red-500";
      default:
        return "text-gray-600";
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-[800px]">
      <div className="p-4 max-h-[80vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Service Request Details</h2>

        {/* Customer Information */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-lg mb-2">Customer Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium">{requestData.customer?.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Customer Type</p>
              <p className="font-medium capitalize">
                {requestData.customer?.type === "INTERNAL"
                  ? "In-house Guest"
                  : "Walk-in Customer"}
              </p>
            </div>
            {requestData.customer?.room && (
              <div>
                <p className="text-sm text-gray-500">Room Number</p>
                <p className="font-medium">{requestData.customer.room}</p>
              </div>
            )}
            {requestData.customer?.user?.email && (
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{requestData.customer.user.email}</p>
              </div>
            )}
          </div>
        </div>

        {/* Service Details */}
        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-2">Services</h3>
          {requestData.services?.map((serviceItem: any, index: number) => (
            <div
              key={index}
              className="flex items-start p-4 bg-gray-50 rounded-lg mb-2"
            >
              <div className="w-16 h-16 flex-shrink-0 rounded-md bg-white flex justify-center items-center overflow-hidden mr-4">
                <Image
                  src={serviceItem.service?.image || "/images/shopping-bag.png"}
                  width={48}
                  height={48}
                  alt={serviceItem.service_name || "Service"}
                  className="object-contain"
                  onError={(e: any) => {
                    e.target.src = "/images/shopping-bag.png";
                  }}
                />
              </div>

              <div className="flex-grow">
                <h4 className="font-medium">{serviceItem.service_name}</h4>
                <p className="text-sm text-gray-500 mb-2">
                  {serviceItem.service?.description ||
                    "No description available"}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <div className="text-sm">
                    <span className="text-gray-500">Price:</span>{" "}
                    {formatCurrency(serviceItem.price)}
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">Quantity:</span>{" "}
                    {serviceItem.quantity}
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500">Subtotal:</span>{" "}
                    {formatCurrency(serviceItem.price * serviceItem.quantity)}
                  </div>
                  {serviceItem.service?.delivery_time && (
                    <div className="text-sm">
                      <span className="text-gray-500">Delivery Time:</span>{" "}
                      {serviceItem.service.delivery_time}
                    </div>
                  )}
                  {serviceItem.service?.service_id && (
                    <div className="text-sm">
                      <span className="text-gray-500">Service ID:</span>{" "}
                      {serviceItem.service.service_id}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-lg mb-2">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">
                ₦{requestData.sub_total.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">VAT</span>
              <span className="font-medium">
                ₦{requestData.vat.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Purchase Tax</span>
              <span className="font-medium">
                ₦{requestData.purchase_tax.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <ServiceChargeTooltip>
                <span className="text-gray-600 whitespace-nowrap">
                  Service Charge
                </span>
              </ServiceChargeTooltip>
              <span className="font-medium">
                ₦{calculateServiceCharge(requestData.total).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="font-semibold">Total</span>
              <span className="font-semibold">
                ₦{requestData.total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Status Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">Request Status</h3>
            <p className={`font-medium ${getStatusColor(requestData.status)}`}>
              {requestData.status}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">Payment Status</h3>
            <p
              className={`font-medium ${getStatusColor(
                requestData.payment_status
              )}`}
            >
              {requestData.payment_status}
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mt-6">
          <h3 className="font-semibold text-lg mb-2">Date & Time</h3>{" "}
          <p className="text-sm">
            <span className="text-gray-500">Created:</span>{" "}
            {formatIsoDate(requestData.createdAt)}
          </p>
          <p className="text-sm">
            <span className="text-gray-500">Last Updated:</span>{" "}
            {formatIsoDate(requestData.updatedAt)}
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default ServiceRequestDetailsModal;
