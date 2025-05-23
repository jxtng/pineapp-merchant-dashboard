import React from "react";
import { Tooltip } from "@mui/material";
import { FiInfo } from "react-icons/fi";

interface ServiceChargeTooltipProps {
  children: React.ReactNode;
}

const ServiceChargeTooltip: React.FC<ServiceChargeTooltipProps> = ({
  children,
}) => {
  return (
    <div className="flex items-center gap-2">
      {children}
      <Tooltip
        title={
          <div className="p-2 space-y-1 text-xs">
            <p>Service Charge Policy:</p>
            <ul className="list-disc list-inside">
              <li>₦1 - ₦499: No charge</li>
              <li>₦500 - ₦9,999: 2%</li>
              <li>₦10,000 - ₦49,999: 1.5%</li>
              <li>₦50,000+: 1% (max ₦500)</li>
              <li>Third-party: +₦150</li>
            </ul>
          </div>
        }
        arrow
        placement="top"
      >
        <span className="cursor-help">
          <FiInfo className="text-gray-400 hover:text-gray-600" />
        </span>
      </Tooltip>
    </div>
  );
};

export default ServiceChargeTooltip;
