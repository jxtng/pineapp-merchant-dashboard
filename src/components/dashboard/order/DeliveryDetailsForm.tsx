import { useState } from "react";
import { useFormik } from "formik";
import Select from "../../select/select";
import statesAndLgas from "../../../../public/data/area.json";
import { PrimaryInput } from "../../inputs/input";
import { type NewOrderTicket } from "@/lib/schemas";
import { PrimaryButton } from "../../button/button";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import LegacySpinner from "../../spinner";

const DeliveryDetailsForm: React.FC<{
  form: ReturnType<typeof useFormik<NewOrderTicket>>;
}> = ({ form }) => {
  const [isDeliveryModalOpen, setIsDeliveryModalOpen] = useState(false);

  const states = Object.keys(statesAndLgas).map((state) => ({
    label: state,
    value: state,
  }));

  return (
    <div className="mx-auto overflow-hidden rounded-lg bg-white shadow-sm">
      {/* Header */}
      <div className="bg-green-50 p-4">
        <h2 className="text-lg font-medium text-gray-800">Delivery Details</h2>
      </div>

      {/* Info Text */}
      <div className="border-b border-gray-100 p-4">
        <ul className="space-y-2 text-sm text-gray-600">
          <li className="flex items-start">
            <span className="mt-1.5 mr-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400"></span>
            <span>
              For third-party delivery, the fee will vary based on the delivery
              location. Please enter your location below.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-medium text-green-600">
              ✓
            </span>
            <span className="text-gray-600">
              <span className="font-medium text-gray-800">NOTE:</span> Kindly
              double-check and provide correct information.
            </span>
          </li>
        </ul>
      </div>

      {/* Form */}
      <div className="space-y-4 p-4">
        {/* State of Delivery */}
        <div>
          <Select
            onSelect={(option) => {
              form.setFieldValue("state", option.value);
              form.setFieldValue("lga", "");
            }}
            value={form.values.state}
            label="Select Delivery State"
            placeholder="Select State"
            options={states}
            name="state"
          />
          {form.touched.state && form.errors.state && (
            <div className="text-[14px] font-normal text-[#D0342C]">
              {form.errors.state}
            </div>
          )}
        </div>

        {/* Select LGA */}
        <div className="flex h-full w-full flex-col">
          <Select
            onSelect={(option: { label: string; value: string }) => {
              form.setFieldValue("lga", option.value);
            }}
            value={form.values.lga}
            label="Select LGA"
            placeholder="Select LGA"
            options={(
              (statesAndLgas as Record<string, string[]>)[form.values.state!] ??
              []
            ).map((lga) => ({
              label: lga,
              value: lga,
            }))}
            name="lga"
          />
          {form.touched.lga && form.errors.lga && (
            <div className="text-[14px] font-normal text-[#D0342C]">
              {form.errors.lga}
            </div>
          )}
        </div>

        {/* Home Address */}
        <PrimaryInput
          label="Home Address"
          name="address"
          value={form.values.address}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          placeholder="Include house Number and Street"
        />

        {/* Lucky Riders */}
        {/* <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
          <span className="text-sm font-medium text-gray-700">
            Lucky Riders:
          </span>
          <div className="flex items-center">
            <span className="text-sm font-medium mr-2">₦150.00</span>
            <button
              type="button"
              onClick={onClose}
              className="w-5 h-5 flex items-center justify-center bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
            >
              <FiX className="w-3 h-3" />
            </button>
          </div>
        </div> */}
        <PrimaryButton
          variant="transparent"
          className="w-full"
          onClick={() => setIsDeliveryModalOpen(true)}
        >
          Select Delivery Provider
        </PrimaryButton>
        <Dialog
          open={isDeliveryModalOpen}
          onClose={() => setIsDeliveryModalOpen(false)}
        >
          <DialogTitle>Select a delivery provider</DialogTitle>
          <DialogContent>
            <LegacySpinner />
          </DialogContent>
          <DialogActions>
            <PrimaryButton
              variant="transparent"
              onClick={() => setIsDeliveryModalOpen(false)}
            >
              Cancel
            </PrimaryButton>
            <PrimaryButton onClick={() => setIsDeliveryModalOpen(false)}>
              Select
            </PrimaryButton>
          </DialogActions>
        </Dialog>

        {/* 3rd Party Recipient Name */}
        <PrimaryInput
          label="3rd Party Recipient Name"
          name="recipientName"
          value={form.values.recipientName}
          onChange={form.handleChange}
          placeholder="e.g Jane Ikenwa"
        />

        {/* 3rd Party Recipient Contact */}
        <PrimaryInput
          label="3rd Party Recipient Contact"
          name="recipientContact"
          value={form.values.recipientContact}
          onChange={form.handleChange}
          placeholder="e.g 0908545332"
          required
        />
      </div>
    </div>
  );
};

export default DeliveryDetailsForm;
