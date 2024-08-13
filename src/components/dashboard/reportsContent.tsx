"use client";

import ReportLayout from "@/src/components/layouts/reportLayout";
import {
  ReservationReports,
  RevenueReports,
  StaffReports,
} from "@/src/components/statCards/reports";
import { useState } from "react";

type Props = {};

function ReportContent({}: Props) {
  const [reportOption, setReportOption] = useState("Reservation Report");
  const reports = ["Reservation Report", "Revenue Report", "Staff Report"];
  const renderReport = () => {
    switch (reportOption) {
      case "Reservation Report":
        return <ReservationReports />;
      case "Revenue Report":
        return <RevenueReports />;
      case "Staff Report":
        return <StaffReports />;
      default:
        return null;
    }
  };
  return (
    <ReportLayout
      reportOption={reportOption}
      setReportOption={setReportOption}
      headerLink={reports}
    >
      {renderReport()}
    </ReportLayout>
  );
}

export default ReportContent;
