"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import ViewResultPageComponent from "@/src/components/dashboard/generativeAI/ViewResult";
import useAiAnalyticsQueries from "@/src/hooks/dashboardQueries/aiAnalyticsQueries";

export default function AnalyticsResultPage() {
  const params = useParams();
  const id = params.id as string;
  const { setAnalysis_id } = useAiAnalyticsQueries();

  useEffect(() => {
    if (id) {
      setAnalysis_id(id);
    }
  }, [id, setAnalysis_id]);

  return <ViewResultPageComponent />;
}
