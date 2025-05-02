"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaReceipt, FaPlus, FaTrash } from "react-icons/fa";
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

// Interface for additional items
interface AdditionalItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

function CustomerServiceForm({
  category,
  packageOption,
  onReset,
}: CustomerServiceFormProps) {
  const router = useRouter();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [selectedCustomerType, setSelectedCustomerType] = useState<string>("");
  const [additionalItems, setAdditionalItems] = useState<AdditionalItem[]>([]);
  const [newItem, setNewItem] = useState<{ name: string; price: string }>({
    name: "",
    price: "",
  });

  // Calculate total price - base price + additional items
  const calculateTotalPrice = () => {
    const basePrice = packageOption.price;
    const additionalPrice = additionalItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    const mainItemPrice = basePrice * formik.values.quantity;
    return mainItemPrice + additionalPrice;
  };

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
    quantity: Yup.number()
      .min(1, "Quantity must be at least 1")
      .required("Quantity is required"),
  });

  const formik = useFormik({
    initialValues: {
      customerName: "",
      customerType: "",
      roomNumber: "",
      phoneNumber: "",
      notes: "",
      quantity: 1,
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
        totalPrice: calculateTotalPrice(),
        additionalItems: additionalItems,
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

  // Handler for adding an additional item
  const handleAddItem = () => {
    if (newItem.name && newItem.price && parseFloat(newItem.price) > 0) {
      const newAdditionalItem: AdditionalItem = {
        id: Math.random().toString(36).substring(2, 9),
        name: newItem.name,
        quantity: 1,
        price: parseFloat(newItem.price),
      };

      setAdditionalItems([...additionalItems, newAdditionalItem]);
      setNewItem({ name: "", price: "" });
    }
  };

  // Handler for removing an additional item
  const handleRemoveItem = (id: string) => {
    setAdditionalItems(additionalItems.filter((item) => item.id !== id));
  };

  // Handler for updating an additional item quantity
  const handleItemQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    setAdditionalItems(
      additionalItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <div>
      {/* Summary section */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-bold border-b pb-3 mb-4">
          Service Summary
        </h2>
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-4">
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
            <h3 className="font-semibold text-gray-600">Price Per Item/Unit</h3>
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
          Service Details
        </h2>

        {/* Quantity section */}
        <div className="mb-6 border-b pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity *
              </label>
              <div className="flex items-center">
                <button
                  type="button"
                  className="border border-gray-300 px-3 py-1 rounded-l-md text-lg"
                  onClick={() => {
                    const newQuantity = Math.max(1, formik.values.quantity - 1);
                    formik.setFieldValue("quantity", newQuantity);
                  }}
                >
                  -
                </button>
                <input
                  aria-label="Quantity"
                  type="number"
                  name="quantity"
                  min="1"
                  value={formik.values.quantity}
                  onChange={formik.handleChange}
                  className="text-center border-t border-b border-gray-300 py-1 w-20"
                />
                <button
                  type="button"
                  className="border border-gray-300 px-3 py-1 rounded-r-md text-lg"
                  onClick={() =>
                    formik.setFieldValue("quantity", formik.values.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
              {formik.touched.quantity && formik.errors.quantity ? (
                <p className="text-red-500 text-sm mt-1">
                  {formik.errors.quantity as string}
                </p>
              ) : null}
              <p className="text-sm text-gray-500 mt-1">
                Number of {category.name.toLowerCase()} items
              </p>
            </div>

            <div>
              <p className="font-medium text-gray-700 mb-1">Subtotal</p>
              <p className="text-lg font-semibold text-[#008B4D]">
                ₦
                {(
                  packageOption.price * formik.values.quantity
                ).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Additional items section */}
        <div className="mb-6 border-b pb-6">
          <h3 className="font-semibold text-gray-800 mb-3">
            Additional Items/Services (Optional)
          </h3>

          {additionalItems.length > 0 && (
            <div className="mb-4">
              <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                {additionalItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <div className="w-2/5">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        ₦{item.price.toLocaleString()} each
                      </p>
                    </div>
                    <div className="flex items-center">
                      <button
                        type="button"
                        className="border border-gray-300 px-2 py-1 rounded-l-md"
                        onClick={() =>
                          handleItemQuantityChange(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span className="border-t border-b border-gray-300 px-3 py-1 min-w-[40px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="border border-gray-300 px-2 py-1 rounded-r-md"
                        onClick={() =>
                          handleItemQuantityChange(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right w-1/4">
                      <p>₦{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 ml-2"
                    >
                      <FaTrash size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Item Name
              </label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({ ...newItem, name: e.target.value })
                }
                placeholder="e.g., Special stain removal"
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price (₦)
              </label>
              <input
                type="number"
                value={newItem.price}
                onChange={(e) =>
                  setNewItem({ ...newItem, price: e.target.value })
                }
                placeholder="e.g., 1500"
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="md:col-span-1">
              <button
                type="button"
                onClick={handleAddItem}
                disabled={
                  !newItem.name ||
                  !newItem.price ||
                  parseFloat(newItem.price) <= 0
                }
                className="w-full py-2 px-4 bg-gray-100 text-gray-700 rounded-md border border-gray-300 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FaPlus size={12} /> Add Item
              </button>
            </div>
          </div>
        </div>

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
              <div>
                <span className="font-medium">{packageOption.name}</span>
                <span className="text-gray-500 ml-2">
                  × {formik.values.quantity}
                </span>
              </div>
              <span>
                ₦
                {(
                  packageOption.price * formik.values.quantity
                ).toLocaleString()}
              </span>
            </div>

            {additionalItems.map((item) => (
              <div key={item.id} className="flex justify-between mb-3">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-500 ml-2">× {item.quantity}</span>
                </div>
                <span>₦{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}

            <div className="border-t pt-3 flex justify-between font-bold">
              <span>Total</span>
              <span className="text-[#008B4D]">
                ₦{calculateTotalPrice().toLocaleString()}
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
