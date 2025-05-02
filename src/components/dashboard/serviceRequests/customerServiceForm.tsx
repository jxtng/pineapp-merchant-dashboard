"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaReceipt } from "react-icons/fa";
import { ServiceCategory } from "@/src/mocks/serviceRequestsMock";
import { PrimaryInput } from "@/src/components/inputs/input";
import { PrimaryButton } from "@/src/components/button/button";
import { SuccessfulPaymentModal } from "@/src/components/modals/successfulPaymentModal";
import Select from "@/src/components/select/select";

interface CustomerServiceFormProps {
  category: ServiceCategory;
  packageOption: any;
  onReset: () => void;
}

// Customer type options
const customerTypes = [
  { label: "In-house Customer", value: "in-house" },
  { label: "Walk-in Customer", value: "walk-in" },
];

function CustomerServiceForm({
  category,
  packageOption,
  onReset,
}: CustomerServiceFormProps) {
  const router = useRouter();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [selectedCustomerType, setSelectedCustomerType] = useState<string>("");

  // Form validation schema
  const validationSchema = Yup.object({
    customerName: Yup.string().required("Customer name is required"),
    customerType: Yup.string().required("Customer type is required"),
    roomNumber: Yup.string().when("customerType", {
      is: "in-house",
      then: () =>
        Yup.string().required("Room number is required for in-house customers"),
      otherwise: () => Yup.string(),
    }),
    phoneNumber: Yup.string().required("Phone number is required"),
  });

  const formik = useFormik({
    initialValues: {
      customerName: "",
      customerType: "",
      roomNumber: "",
      phoneNumber: "",
      notes: "",
    },
    validationSchema,
    onSubmit: (values) => {
      // In a real app, this would submit the service request
      console.log("Service request submitted:", {
        ...values,
        category: category.name,
        categoryId: category._id,
        option: packageOption.name,
        optionId: packageOption._id,
        price: packageOption.price,
        serviceId: `SRV${Math.floor(Math.random() * 100000)
          .toString()
          .padStart(5, "0")}`,
        created_at: new Date().toISOString(),
      });

      // Generate a mock payment URL
      setPaymentUrl(
        `https://payment.example.com/service-payment/${Math.random()
          .toString(36)
          .substring(2, 15)}`
      );
      setShowPaymentModal(true);
    },
  });

  // Handler for customer type selection
  const handleCustomerTypeSelect = (option: {
    label: string;
    value: string;
  }) => {
    formik.setFieldValue("customerType", option.value);
    setSelectedCustomerType(option.value);

    // Clear room number if not in-house
    if (option.value !== "in-house") {
      formik.setFieldValue("roomNumber", "");
    }
  };

  return (
    <div>
      {/* Summary section */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-bold border-b pb-3 mb-4">
          Service Summary
        </h2>
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-gray-100 flex justify-center items-center overflow-hidden">
              <Image
                src={category.icon || "/images/shopping-bag.png"}
                width={28}
                height={28}
                alt={category.name}
                className="object-contain"
                onError={(e: any) => {
                  e.target.src = "/images/shopping-bag.png";
                }}
              />
            </div>
            <div>
              <h3 className="font-medium text-gray-600">Category</h3>
              <p className="font-medium">{category.name}</p>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-600">Service Package</h3>
            <p className="font-medium">{packageOption.name}</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-600">Price</h3>
            <p className="font-medium text-[#008B4D]">
              ₦{packageOption.price.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Form section */}
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white border border-gray-200 rounded-lg p-6"
      >
        <h2 className="text-lg font-bold border-b pb-3 mb-6">
          Customer Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PrimaryInput
            name="customerName"
            label="Customer Name *"
            placeholder="Enter customer's full name"
            value={formik.values.customerName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.customerName && formik.errors.customerName
                ? formik.errors.customerName
                : undefined
            }
          />

          <Select
            options={customerTypes}
            onSelect={handleCustomerTypeSelect}
            label="Customer Type *"
            placeholder="Select customer type"
            name="customerType"
            value={selectedCustomerType}
            error={
              formik.touched.customerType && formik.errors.customerType
                ? formik.errors.customerType
                : undefined
            }
            variant="coloured"
          />

          {formik.values.customerType === "in-house" && (
            <PrimaryInput
              name="roomNumber"
              label="Room Number *"
              placeholder="Enter customer's room number"
              value={formik.values.roomNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.roomNumber && formik.errors.roomNumber
                  ? formik.errors.roomNumber
                  : undefined
              }
            />
          )}

          <PrimaryInput
            name="phoneNumber"
            label="Phone Number *"
            placeholder="Enter customer's phone number"
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.phoneNumber && formik.errors.phoneNumber
                ? formik.errors.phoneNumber
                : undefined
            }
          />

          <div className="md:col-span-2">
            <PrimaryInput
              name="notes"
              type="textarea"
              label="Additional Notes"
              placeholder="Any special instructions or details for this service request"
              value={formik.values.notes}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>

        {/* Payment preview */}
        <div className="mt-8 border-t pt-6">
          <div className="flex items-center gap-3 mb-4">
            <FaReceipt className="text-[#008B4D] text-xl" />
            <h3 className="text-lg font-bold">Payment Preview</h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between mb-3">
              <span className="font-medium">{packageOption.name}</span>
              <span>₦{packageOption.price.toLocaleString()}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold">
              <span>Total</span>
              <span className="text-[#008B4D]">
                ₦{packageOption.price.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-8 flex flex-wrap justify-end gap-4">
          <PrimaryButton
            type="button"
            variant="transparent"
            width="w-fit"
            onClick={onReset}
          >
            Cancel
          </PrimaryButton>
          <PrimaryButton
            type="submit"
            width="w-fit"
            disabled={formik.isSubmitting || !formik.isValid || !formik.dirty}
          >
            Request Service & Proceed to Payment
          </PrimaryButton>
        </div>
      </form>

      {/* Payment modal */}
      <SuccessfulPaymentModal
        isOpen={showPaymentModal}
        onClose={() => {
          setShowPaymentModal(false);
          router.push("/admin/service-requests");
        }}
        paymentUrl={paymentUrl}
        message="Your service request has been initiated successfully. Please complete the payment to proceed."
        successMessage="After completing your payment, please return to the service requests page and refresh to see your updated service request status."
      />
    </div>
  );
}

export default CustomerServiceForm;
