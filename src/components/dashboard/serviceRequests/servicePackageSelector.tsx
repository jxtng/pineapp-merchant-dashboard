import React, { useState } from "react";
import Image from "next/image";
import { FaSearch } from "react-icons/fa";
import Empty from "../../Empty";

interface ServicePackageSelectorProps {
  category: any;
  services: any[];
  onSelect: (packageOption: any) => void;
}

const ServicePackageSelector: React.FC<ServicePackageSelectorProps> = ({
  category,
  services,
  onSelect,
}) => {
  const [searchKeyword, setSearchKeyword] = useState("");

  // Filter services based on search keyword
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      searchKeyword === "" ||
      service.description
        ?.toLowerCase()
        .includes(searchKeyword.toLowerCase()) ||
      service.service_id?.toLowerCase().includes(searchKeyword.toLowerCase());
    return matchesSearch;
  });

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        Select a Service for {category.name}
      </h2>

      {/* Search bar */}
      <div className="mb-6 relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search services..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            // Find service option name from category
            const serviceOption = category.options?.find(
              (opt: any) => opt._id === service.service_option
            );

            return (
              <div
                key={service._id}
                className="border border-gray-200 rounded-lg p-4 bg-white hover:bg-green-50 hover:shadow-md transition-all cursor-pointer"
                onClick={() => onSelect(service)}
              >
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 rounded-md bg-gray-100 flex justify-center items-center overflow-hidden mr-3">
                    <Image
                      src={service.image || "/images/shopping-bag.png"}
                      width={48}
                      height={48}
                      alt={service.description}
                      className="object-contain"
                      onError={(e: any) => {
                        e.target.src = "/images/shopping-bag.png";
                      }}
                    />
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">
                      ID: {service.service_id}
                    </span>
                    <h3 className="font-bold">
                      {serviceOption?.name || "Service Option"}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4">
                  {service.description}
                </p>

                <div className="flex flex-wrap justify-between gap-4 mt-2">
                  <div className="flex flex-col mb-2">
                    <span className="text-xs text-gray-500">Price</span>
                    <span className="font-semibold">
                      ₦{service.price?.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex flex-col mb-2">
                    <span className="text-xs text-gray-500">Delivery Time</span>
                    <span className="font-semibold">
                      {service.delivery_time}
                    </span>
                  </div>

                  <div className="flex flex-col mb-2">
                    <span
                      className={
                        service.availability
                          ? "text-primary font-medium"
                          : "text-red-500"
                      }
                    >
                      {service.availability ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Empty
          title="No services found"
          description={
            searchKeyword
              ? `No services matching '${searchKeyword}'`
              : "No services available for this category"
          }
        />
      )}
    </div>
  );
};

export default ServicePackageSelector;
