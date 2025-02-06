import { useState } from "react";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import { PrimaryInput } from "../inputs/input";
import SubscribeModal from "../dashboard/settings/subscribeModal";

type Props = {
  companyName: string; // Receive selected country name
};

function LogisticsSignupCard({ companyName }: Props) {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubscribe = () => {
    setIsModalOpen(true); // Open the modal
  };

  const handleCloseModal = () => {
    setIsModalOpen(false); // Close the modal
  };

  return (
    <div className="flex flex-col gap-2 space-y-3">
      <PrimaryInput
        name="Business_name"
        placeholder="Ntachi Osa"
        label="Business Name"
      />
      <PrimaryInput
        name="Business_CAC_Number"
        placeholder="RC123456"
        label="Business CAC Number"
      />
      <PrimaryInput
        name="address"
        placeholder="No 12 Independence Layout Enugu"
        label="Physical address of the business"
      />
      <PrimaryInput
        name="Contact"
        placeholder="0805637849"
        label="Contact Information: Phone number"
      />
      <PrimaryInput
        name="email_contact"
        placeholder="example: johndoe@example.com"
        label="Contact Information: email address"
      />
      <PrimaryInput
        name="email_contact"
        placeholder="example:Food delivery platform connecting local restaurants with customers."
        label="Nature of Business: Brief description of the business and products/ services offered."
      />
      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          onClick={() => setOpensideBar(!opensideBar)}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button
          onClick={handleSubscribe}
          className="bg-[#008B4D] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]"
        >
          Subscribe
        </button>
      </div>

      {/* Subscribe Modal */}
      <SubscribeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        companyName={companyName}
      />
    </div>
  );
}

export default LogisticsSignupCard;
