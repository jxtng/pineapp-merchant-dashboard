import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PrimaryInput } from "../../inputs/input";
import { PrimaryButton } from "../../button/button";
import Select from "../../select/select";
import useServiceQueries from "@/src/hooks/dashboardQueries/serviceQueries";
import Image from "next/image";
import { HiTrash } from "react-icons/hi2";
import { FaPlus } from "react-icons/fa";
import Spinner from "../../spinner";
import { notify, calculateServiceCharge } from "@/src/utils/function";
import { FiInfo } from "react-icons/fi";
import { Tooltip } from "@mui/material";

interface CustomerServiceFormProps {
  category: any;
  packageOption: any;
  onReset: () => void;
}

interface AdditionalService {
  id: string;
  quantity: number;
  name: string;
  price: number;
  image?: string;
}

interface SelectOption {
  label: string;
  value: string;
}

const CustomerServiceForm: React.FC<CustomerServiceFormProps> = ({
  category,
  packageOption,
  onReset,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableServices, setAvailableServices] = useState<any[]>([]);
  const [additionalServices, setAdditionalServices] = useState<
    AdditionalService[]
  >([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  const { allServices, createCustomerServiceRequest } = useServiceQueries();

  // Form validation schema
  const validationSchema = Yup.object({
    customerName: Yup.string().required("Customer name is required"),
    customerType: Yup.string().required("Customer type is required"),
    roomNumber: Yup.string().when("customerType", {
      is: "INTERNAL",
      then: () =>
        Yup.string().required("Room number is required for in-house customers"),
      otherwise: () => Yup.string(),
    }),
    quantity: Yup.number()
      .min(1, "Quantity must be at least 1")
      .required("Quantity is required"),
  });

  // Initialize formik
  const formik = useFormik({
    initialValues: {
      customerName: "",
      customerType: "",
      roomNumber: "",
      quantity: 1,
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      try {
        const services = [
          {
            id: packageOption._id,
            quantity: values.quantity,
          },
          ...additionalServices.map((service) => ({
            id: service.id,
            quantity: service.quantity,
          })),
        ];

        const payload = {
          services,
          customer: {
            name: values.customerName,
            room: values.roomNumber || "",
            type: values.customerType,
          },
        };

        await createCustomerServiceRequest.mutateAsync(payload, {
          onSuccess: (data) => {
            notify(data.message || "Service request created successfully!", {
              type: "success",
            });
            setIsSubmitting(false);
            onReset(); // Go back to the main service requests page
          },
          onError: (error: any) => {
            setIsSubmitting(false);
            throw error; // Re-throw the error to be caught by the catch block
          },
        });
      } catch (error: any) {
        console.error("Error creating service request:", error);
        setIsSubmitting(false);
      }
    },
  });

  // Calculate total cost and service fee
  const totalCost = React.useMemo(() => {
    let subtotal = packageOption.price * (formik.values.quantity || 1);

    additionalServices.forEach((service) => {
      subtotal += service.price * service.quantity;
    });

    const serviceFee = calculateServiceCharge(subtotal);
    const total = subtotal + serviceFee;

    return {
      subtotal,
      serviceFee,
      total,
    };
  }, [packageOption.price, formik.values.quantity, additionalServices]);

  // Prepare services for dropdown
  useEffect(() => {
    if (allServices.data?.services) {
      // Filter services that aren't already selected and are available
      const alreadySelectedIds = [
        packageOption._id,
        ...additionalServices.map((service) => service.id),
      ];

      const availableServicesList = allServices.data.services.filter(
        (service: any) =>
          !alreadySelectedIds.includes(service._id) &&
          service.availability === true
      );

      setAvailableServices(availableServicesList);
    }
  }, [allServices.data.services, packageOption._id, additionalServices]);

  // Find service option name
  const serviceOption = category.options?.find(
    (opt: any) => opt._id === packageOption.service_option
  );

  // Handle adding additional service
  const handleAddService = () => {
    if (!selectedServiceId) {
      notify("Please select a service", { type: "error" });
      return;
    }

    const selectedService = availableServices.find(
      (service: any) => service._id === selectedServiceId
    );

    if (selectedService) {
      setAdditionalServices([
        ...additionalServices,
        {
          id: selectedService._id,
          quantity: selectedQuantity,
          name: selectedService.description,
          price: selectedService.price,
          image: selectedService.image,
        },
      ]);

      // Reset form
      setSelectedServiceId("");
      setSelectedQuantity(1);
      setShowAddForm(false);
    }
  };

  // Handle removing additional service
  const handleRemoveService = (serviceId: string) => {
    setAdditionalServices(
      additionalServices.filter((service) => service.id !== serviceId)
    );
  };

  // Customer type options
  const customerTypeOptions = [
    { label: "In-house Guest", value: "INTERNAL" },
    { label: "Walk-in Customer", value: "EXTERNAL" },
  ];

  return (
    <form onSubmit={formik.handleSubmit} className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 className="text-xl font-bold mb-4">Selected Service</h2>

        <div className="flex items-start mb-4 bg-gray-50 p-4 rounded-md">
          <div className="w-16 h-16 flex-shrink-0 rounded-md bg-gray-100 flex justify-center items-center overflow-hidden mr-4">
            <Image
              src={packageOption.image || "/images/shopping-bag.png"}
              width={48}
              height={48}
              alt={packageOption.description}
              className="object-contain"
              onError={(e: any) => {
                e.target.src = "/images/shopping-bag.png";
              }}
            />
          </div>

          <div className="flex-grow">
            <span className="text-sm text-gray-500">
              Category: {category.name}
            </span>
            <h3 className="font-bold text-lg">
              {serviceOption?.name || "Service Option"}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              {packageOption.description}
            </p>

            <div className="flex flex-wrap gap-x-10 gap-y-4">
              <div className="flex flex-col">
                <span className="text-xs text-gray-500">Price</span>
                <span className="font-semibold">
                  ₦{packageOption.price?.toLocaleString()}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-gray-500">Delivery Time</span>
                <span className="font-semibold">
                  {packageOption.delivery_time}
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-xs text-gray-500">Service ID</span>
                <span className="font-semibold">
                  {packageOption.service_id}
                </span>
              </div>
            </div>
          </div>

          <div className="ml-4">
            <div className="flex flex-col">
              <label className="text-xs text-gray-500 mb-1" htmlFor="quantity">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                name="quantity"
                id="quantity"
                placeholder="Quantity"
                title="Service quantity"
                value={formik.values.quantity}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-16 border border-gray-300 rounded p-1 text-center"
              />
              {formik.touched.quantity && formik.errors.quantity ? (
                <div className="text-red-500 text-xs mt-1">
                  {formik.errors.quantity}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Services Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <div className="flex items-center mb-4">
          <h2 className="text-xl font-bold">Additional Services</h2>
          <PrimaryButton
            size="sm"
            onClick={() => setShowAddForm(!showAddForm)}
            disabled={availableServices.length === 0}
            className="!w-fit ml-auto"
          >
            <FaPlus /> {showAddForm ? "Cancel" : "Add Service"}
          </PrimaryButton>
        </div>

        {showAddForm && (
          <div className="bg-gray-50 p-4 rounded-md mb-4">
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-grow min-w-[200px]">
                <label
                  className="text-sm text-gray-700 mb-1 block"
                  htmlFor="service-select"
                >
                  Select Service
                </label>
                <Select
                  name="service-select"
                  options={availableServices.map((service: any) => ({
                    label: `${service.description} (₦${service.price})`,
                    value: service._id,
                  }))}
                  onSelect={(option: SelectOption) => {
                    setSelectedServiceId(option.value);
                  }}
                  value={selectedServiceId}
                  variant="coloured"
                  placeholder={
                    availableServices.length === 0
                      ? "No more services available"
                      : "Select a service"
                  }
                  disabled={availableServices.length === 0}
                />
              </div>

              <div className="w-24">
                <label
                  className="text-sm text-gray-700 mb-1 block"
                  htmlFor="service-quantity"
                >
                  Quantity
                </label>
                <input
                  id="service-quantity"
                  type="number"
                  min="1"
                  placeholder="Quantity"
                  title="Additional service quantity"
                  value={selectedQuantity}
                  onChange={(e) =>
                    setSelectedQuantity(parseInt(e.target.value) || 1)
                  }
                  className="w-full border border-gray-300 py-3.5 px-2 text-center rounded-[10px]"
                />
              </div>

              <div>
                <PrimaryButton
                  size="md"
                  onClick={handleAddService}
                  disabled={!selectedServiceId}
                >
                  Add
                </PrimaryButton>
              </div>
            </div>
          </div>
        )}

        {additionalServices.length > 0 ? (
          <div className="space-y-3">
            {additionalServices.map((service) => (
              <div
                key={service.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-md"
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-md bg-gray-100 flex justify-center items-center overflow-hidden mr-3">
                    <Image
                      src={service.image || "/images/shopping-bag.png"}
                      width={32}
                      height={32}
                      alt={service.name}
                      className="object-contain"
                      onError={(e: any) => {
                        e.target.src = "/images/shopping-bag.png";
                      }}
                    />
                  </div>

                  <div>
                    <h4 className="font-medium">{service.name}</h4>
                    <div className="flex gap-4 text-sm">
                      <span>₦{service.price?.toLocaleString()}</span>
                      <span>Quantity: {service.quantity}</span>
                      <span className="font-medium">
                        Subtotal: ₦
                        {(service.price * service.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${service.name}`}
                  title={`Remove ${service.name}`}
                  onClick={() => handleRemoveService(service.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <HiTrash size={18} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic text-sm">
            No additional services selected. You can add more services if
            needed.
          </p>
        )}
      </div>

      {/* Customer Details Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 className="text-xl font-bold mb-4">Customer Details</h2>

        <div className="space-y-4">
          <Select
            name="customerType"
            options={customerTypeOptions}
            onSelect={(option: SelectOption) => {
              formik.setFieldValue("customerType", option.value);
              // Clear room number if not INTERNAL
              if (option.value !== "INTERNAL") {
                formik.setFieldValue("roomNumber", "");
              }
            }}
            variant="coloured"
            value={formik.values.customerType}
            label="Customer Type *"
            placeholder="Select customer type"
            error={
              formik.touched.customerType && formik.errors.customerType
                ? (formik.errors.customerType as string)
                : undefined
            }
          />

          <PrimaryInput
            name="customerName"
            placeholder="Enter customer name"
            label="Customer Name *"
            value={formik.values.customerName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.customerName && formik.errors.customerName
                ? formik.errors.customerName
                : undefined
            }
          />

          {formik.values.customerType === "INTERNAL" && (
            <PrimaryInput
              name="roomNumber"
              placeholder="Enter room number"
              label="Room Number *"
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
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        <div className="space-y-2">
          <div className="flex justify-between py-2 border-b">
            <span>Main Service</span>
            <span>
              ₦
              {(
                packageOption.price * (formik.values.quantity || 1)
              ).toLocaleString()}
            </span>
          </div>

          {additionalServices.length > 0 && (
            <>
              {additionalServices.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between py-2 border-b"
                >
                  <span>
                    {service.name} (x{service.quantity})
                  </span>
                  <span>
                    ₦{(service.price * service.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </>
          )}

          <div className="flex justify-between py-2 border-b">
            <span>Subtotal</span>
            <span>₦{totalCost.subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-2 border-b">
            <div className="flex items-center gap-2">
              <span>Service Fee</span>
              <Tooltip
                title="Service fee is calculated based on the subtotal amount"
                arrow
                placement="top"
              >
                <span className="cursor-help">
                  <FiInfo className="text-gray-400 hover:text-gray-600" />
                </span>
              </Tooltip>
            </div>
            <span>₦{totalCost.serviceFee.toLocaleString()}</span>
          </div>

          <div className="flex justify-between py-2 font-bold text-lg">
            <span>Total</span>
            <span>₦{totalCost.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-6 gap-6">
        <PrimaryButton type="button" variant="transparent" onClick={onReset}>
          Cancel
        </PrimaryButton>

        <PrimaryButton type="submit" disabled={isSubmitting || !formik.isValid}>
          {isSubmitting ? (
            <div className="flex items-center gap-4">
              <Spinner size="size-4" /> Creating Request...
            </div>
          ) : (
            "Submit Service Request"
          )}
        </PrimaryButton>
      </div>
    </form>
  );
};

export default CustomerServiceForm;
