"use client";

import { useState, ReactNode, SetStateAction } from "react";
import { useAtom } from "jotai";
import { isEmpty } from "lodash";
import { motion } from "framer-motion";

// Icons
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

// Components
import { PrimaryInput } from "@/src/components/inputs/input";
import SidebarOptions from "@/src/components/layouts/sidebarOptions";
import LogisticsCard from "@/src/components/statCards/logisticsCard";
import LogisticsSignupCard from "@/src/components/updateCards.tsx/logisticsSignupCard";
import Spinner from "../../spinner";
import Empty from "../../Empty";

// State and Hooks
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import {
  useGetLogistics,
  useFetchSubscribedLogistics,
  useUnsubscribeLogistics,
} from "@/src/hooks/dashboardQueries/useSettings";
import { useGetMerchantDetails } from "@/src/hooks/dashboardQueries/useMerchant";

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
    className="bg-[#008B4D0A] border border-[#D1E7DD] rounded-[12px] p-[42px] w-full max-w-[1000px] h-[341px] shadow-lg flex flex-col gap-[39px]"
  >
    <div className="flex justify-between items-center mb-3">
      <p className="font-bold text-lg text-[#333]">{company.name}</p>
      <button
        type="button"
        onClick={() => onUnsubscribe(company._id)}
        disabled={isUnsubscribing}
        className={`${
          isUnsubscribing ? "bg-gray-300" : "bg-[#D206061F] hover:bg-[#d3a8a8]"
        } border border-[#3333331F] text-[#7A3C3C] px-4 py-2 rounded text-sm transition`}
      >
        {isUnsubscribing ? (
          <span className="flex items-center justify-center">
            <AiOutlineLoading3Quarters className="animate-spin mr-2 h-4 w-4 text-[#7A3C3C]" />
            Unsubscribing...
          </span>
        ) : (
          "Unsubscribe"
        )}
      </button>
    </div>
    <p className="text-sm text-gray-800">{company.address}</p>
    <p className="text-sm text-gray-800 mb-2">
      Coverage: {company.service_coverage}
    </p>
    <div className="space-y-2">
      <a
        href={`tel:${company.business_phone}`}
        className="flex items-center text-[#333] font-semibold space-x-2 hover:text-green-600"
      >
        <span>Contact:</span>
        <span>{company.business_phone}</span>
        <HiOutlinePhone className="text-xl text-primary" />
        <span className="text-sm">Call</span>
      </a>
      <a
        href={`mailto:${company.business_email}`}
        className="flex items-center font-semibold text-[#333] space-x-2 hover:text-green-600"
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
      company.name.toLowerCase().includes(searchQuery.toLowerCase())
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
    if (isLogisticsLoading) return <Spinner />;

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
        className="flex justify-center w-full gap-10"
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
      <div className="items-center space-y-3 justify-center w-full">
        <p className="lg:text-[25px] md:text-[20px] text-base leading-[30px] font-[500] font-manrope text-center text-neutral-800">
          Verified Logistics Companies in Enugu State
        </p>
        <p className="text-center font-[400] md:text-[15px] text-sm lg:text-[18px] font-manrope leading-[24px]">
          Our platform provides a curated list of top-tier logistics providers,
          empowering businesses to seamlessly deliver orders to customers.
        </p>
        <PrimaryInput
          placeholder="Search"
          name="search"
          bg="border-primary/[26%] bg-[#FFFFF0]"
          type="search"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      {/* Available Logistics Companies Grid */}
      <div className="flex items-center justify-center h-full w-full">
        <div className="w-full my-5 grid md:grid-cols-2 lg:grid-cols-3 lg:gap-x-2 gap-y-4 lg:gap-y-10 justify-center items-center">
          {isLogisticsLoading ? (
            <div className="md:col-span-2 lg:col-span-3 flex justify-center">
              <Spinner />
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
      }
    );
  };

  return (
    <div className="bg-[#008B4D0A] rounded-2xl p-6 mx-auto shadow-[0px_24px_32px_0px_rgba(0,0,0,0.14)]">
      <div className="mt-10 flex flex-col items-center w-full">
        <p className="text-center text-2xl font-semibold text-[#333] mb-6">
          Subscribed Logistics
        </p>
        <div className="w-full flex flex-col items-center space-y-6">
          {isSubscribedLogisticsLoading ? (
            <Spinner />
          ) : isEmpty(subscribedLogisticsData?.companies) ? (
            <Empty />
          ) : (
            <div className="w-full flex flex-col items-center space-y-6">
              {subscribedLogisticsData?.companies.map(
                (company: LogisticsCompany) => (
                  <SubscribedLogisticsCard
                    key={company._id}
                    company={company}
                    onUnsubscribe={handleUnsubscribe}
                    isUnsubscribing={unsubscribingId === company._id}
                  />
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
