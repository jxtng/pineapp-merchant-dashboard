"use client";
import { classNames } from "@/src/utils/function";
import { countries, nigeria } from "./countries";
import Select from "../select/select";
import { getInputClassName, PrimaryInput } from "./input";
import { useState } from "react";

interface PhoneNumberInputProps
  extends Omit<React.ComponentProps<"input">, "onChange"> {
  name?: string;
  label?: React.ReactNode;
  onChange?: (value: string) => void;
  error?: string;
  classes?: Partial<Record<"main" | "label" | "input", string>>;
}

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  name = "phone_number",
  classes,
  label,
  onChange,
  error,
  ...props
}) => {
  const [selectedCountry, setSelectedCountry] = useState(nigeria);
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <div
      className={classNames(
        "flex flex-col gap-2 w-full items-stretch",
        classes?.main
      )}
    >
      {label && (
        <label className={classes?.label} htmlFor={name}>
          {label}
        </label>
      )}

      <div className={classNames(getInputClassName(), "flex items-center")}>
        <Select
          buttonClasses="border-none p-0 rounded-none w-fit [&_~[data-select-content]]:w-fit"
          name="area_code"
          options={countries.map((country) => ({
            label: (
              <div className="flex gap-1 [&_svg]:size-4 [&_svg]:shrink-0 text-sms items-center">
                <country.flag /> {country.code} ({country.name})
              </div>
            ),
            value: country.name,
            country,
          }))}
          LabelFormatter={({ selectedOptions: [{ country }] }) => (
            <div className="flex gap-1 [&_svg]:size-4 [&_svg]:shrink-0 text-sms items-center">
              <country.flag /> {country.code}
            </div>
          )}
          value={selectedCountry.name}
          onSelect={({ country }) => {
            setSelectedCountry(country);
            onChange?.(country.code + phoneNumber);
          }}
        />

        <input
          type="text"
          name={name}
          className={classNames(
            "bg-transparent w-full h-auto outline-none text-neutral-800",
            classes?.input
          )}
          onChange={(e) => {
            setPhoneNumber(e.target.value);
            onChange?.(selectedCountry.code + e.target.value);
          }}
          value={phoneNumber}
          {...props}
        />
      </div>

      {error && <small className="text-red-500">{error}</small>}
    </div>
  );
};

export default PhoneNumberInput;
