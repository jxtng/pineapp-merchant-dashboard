"use client";

import { useState, ReactNode, SetStateAction } from "react";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { motion } from "framer-motion";

// Icons
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

// Components
import { PrimaryInput } from "@/components/inputs/input";
import SidebarOptions from "@/components/layouts/sidebarOptions";
import LogisticsCard from "@/components/statCards/logisticsCard";
import LogisticsSignupCard from "@/components/updateCards.tsx/logisticsSignupCard";
import LegacySpinner from "../../spinner";
import Empty from "../../Empty";

// State and Hooks
import { sidebarOptionAtom } from "@/store/uiAtoms";
import {
  useGetLogistics,
  useFetchSubscribedLogistics,
  useUnsubscribeLogistics,
} from "@/hooks/dashboardQueries/useSettings";
import { useGetMerchantDetails } from "@/hooks/dashboardQueries/useMerchant";

// Types
interface LogisticsCompany {
  _id: string;
  name: string;
  address: string;
  logo?: string;
  business_phone: string;
  business_email: string;
  service_coverage: string;
}

interface SubscribedLogisticsCardProps {
  company: LogisticsCompany;
  onUnsubscribe: (id: string) => void;
  isUnsubscribing: boolean;
}

// Helper component for subscribed logistics cards
const SubscribedLogisticsCard = ({
  company,
  onUnsubscribe,
  isUnsubscribing,
}: SubscribedLogisticsCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3 }}
    className="flex h-[341px] w-full max-w-[1000px] flex-col gap-[39px] rounded-[12px] border border-[#D1E7DD] bg-[#008B4D0A] p-[42px] shadow-lg"
  >
    <div className="mb-3 flex items-center justify-between">
      <p className="text-lg font-bold text-[#333]">{company.name}</p>
      <button
        type="button"
        onClick={() => onUnsubscribe(company._id)}
        disabled={isUnsubscribing}
        className={`${
          isUnsubscribing ? "bg-gray-300" : "bg-[#D206061F] hover:bg-[#d3a8a8]"
        } rounded border border-[#3333331F] px-4 py-2 text-sm text-[#7A3C3C] transition`}
      >
        {isUnsubscribing ? (
          <span className="flex items-center justify-center">
            <AiOutlineLoading3Quarters className="mr-2 h-4 w-4 animate-spin text-[#7A3C3C]" />
            Unsubscribing...
          </span>
        ) : (
          "Unsubscribe"
        )}
      </button>
    </div>
    <p className="text-sm text-gray-800">{company.address}</p>
    <p className="mb-2 text-sm text-gray-800">
      Coverage: {company.service_coverage}
    </p>
    <div className="space-y-2">
      <a
        href={`tel:${company.business_phone}`}
        className="flex items-center space-x-2 font-semibold text-[#333] hover:text-green-600"
      >
        <span>Contact:</span>
        <span>{company.business_phone}</span>
        <HiOutlinePhone className="text-xl text-primary" />
        <span className="text-sm">Call</span>
      </a>
      <a
        href={`mailto:${company.business_email}`}
        className="flex items-center space-x-2 font-semibold text-[#333] hover:text-green-600"
      >
        <span>Email:</span>
        <span>{company.business_email}</span>
        <HiOutlineMail className="text-xl text-primary" />
      </a>
    </div>
  </motion.div>
);

export default function Logistics(): JSX.Element {
  const [isSidebarOpen, setIsSidebarOpen] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // API Hooks
  const { data: logisticsData, isPending: isLogisticsLoading } =
    useGetLogistics();

  // Filter logistics companies based on search query
  const filteredLogisticsCompanies = logisticsData?.logistics?.filter(
    (company: LogisticsCompany) =>
      company.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleLogisticsCardClick = (company: LogisticsCompany) => {
    setSidebarChildren(<LogisticsSignupCard companyDetails={company} />);
    setSidebarTitle("Logistics Signup Details");
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSearchChange = (e: {
    target: { value: SetStateAction<string> };
  }) => {
    setSearchQuery(e.target.value);
  };

  const renderLogisticsGrid = () => {
    if (isLogisticsLoading) return <LegacySpinner />;

    if (isEmpty(filteredLogisticsCompanies)) {
      return (
        <div className="md:col-span-2 lg:col-span-3">
          <Empty />
        </div>
      );
    }

    return filteredLogisticsCompanies.map((company: LogisticsCompany) => (
      <button
        type="button"
        title="Click to view logistics signup details"
        onClick={() => handleLogisticsCardClick(company)}
        key={company._id}
        className="flex w-full justify-center gap-10"
      >
        <LogisticsCard
          location={company.address}
          logo={company?.logo || "https://placehold.co/150"}
          company={company.name}
        />
      </button>
    ));
  };

  return (
    <div className="w-full flex-col">
      {/* Header and Search Section */}
      <div className="w-full items-center justify-center space-y-3">
        <p className="text-center text-base leading-[30px] font-medium text-neutral-800 md:text-[20px] lg:text-[25px]">
          Verified Logistics Companies in Enugu State
        </p>
        <p className="text-center text-sm leading-[24px] font-normal md:text-[15px] lg:text-[18px]">
          Our platform provides a curated list of top-tier logistics providers,
          empowering businesses to seamlessly deliver orders to customers.
        </p>
        <PrimaryInput
          placeholder="Search"
          name="search"
          bg="border-primary/26 bg-[#FFFFF0]"
          type="search"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      {/* Available Logistics Companies Grid */}
      <div className="flex h-full w-full items-center justify-center">
        <div className="my-5 grid w-full items-center justify-center gap-y-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-2 lg:gap-y-10">
          {isLogisticsLoading ? (
            <div className="flex justify-center md:col-span-2 lg:col-span-3">
              <LegacySpinner />
            </div>
          ) : (
            renderLogisticsGrid()
          )}
        </div>
      </div>

      {/* Sidebar Component */}
      <SidebarOptions title={sidebarTitle}>{sidebarChildren}</SidebarOptions>
    </div>
  );
}

export function SubscribedLogistics() {
  const [unsubscribingId, setUnsubscribingId] = useState<string | null>(null);
  const { data: merchantDetails } = useGetMerchantDetails();
  const merchantId = merchantDetails?.merchant._id;

  const {
    data: subscribedLogisticsData,
    isPending: isSubscribedLogisticsLoading,
  } = useFetchSubscribedLogistics(merchantId);

  const { mutate: unsubscribeFromLogistics } = useUnsubscribeLogistics();

  const handleUnsubscribe = (logisticsId: string) => {
    setUnsubscribingId(logisticsId);
    unsubscribeFromLogistics(
      {
        merchantId,
        logisticsId,
      },
      {
        onSettled: () => {
          setUnsubscribingId(null);
        },
      },
    );
  };

  return (
    <div className="mx-auto rounded-2xl bg-[#008B4D0A] p-6 shadow-[0px_24px_32px_0px_rgba(0,0,0,0.14)]">
      <div className="mt-10 flex w-full flex-col items-center">
        <p className="mb-6 text-center text-2xl font-semibold text-[#333]">
          Subscribed Logistics
        </p>
        <div className="flex w-full flex-col items-center space-y-6">
          {isSubscribedLogisticsLoading ? (
            <LegacySpinner />
          ) : isEmpty(subscribedLogisticsData?.companies) ? (
            <Empty />
          ) : (
            <div className="flex w-full flex-col items-center space-y-6">
              {subscribedLogisticsData?.companies.map(
                (company: LogisticsCompany) => (
                  <SubscribedLogisticsCard
                    key={company._id}
                    company={company}
                    onUnsubscribe={handleUnsubscribe}
                    isUnsubscribing={unsubscribingId === company._id}
                  />
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
