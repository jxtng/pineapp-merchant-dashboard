"use client";
import ReportLayout from "@/src/components/layouts/reportLayout";
import { ReservationReports } from "@/src/components/statCards/reports";
import { useState } from "react";

function ReportContent() {
  const [reportOption, setReportOption] = useState("Reservation Report");
  const reports = ["Reservation Report"];

  return (
    <ReportLayout
      reportOption={reportOption}
      setReportOption={setReportOption}
      headerLink={reports}
    >
      <ReservationReports />
    </ReportLayout>
  );
}

export default ReportContent;
