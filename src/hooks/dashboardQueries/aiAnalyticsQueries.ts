import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { AiAnalyticsQueryTypes } from "@/src/api/types"; // Import AiAnalyticsQueryTypes
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import React from "react";

function useAiAnalyticsQueries() {
  const auth: any = useAtomValue(authAtom);
  const [analysis_id, setAnalysis_id] = React.useState("");
  const queryClient = useQueryClient();

  // Fetch a specific analytics data using a query
  const getAiAnalytics = useQuery({
    queryKey: ["aiAnalytics", auth?.merchant, analysis_id],
    queryFn: async () => {
      if (analysis_id) {
        const response = await api.get(
          APIEndpoints.analytics.GET_AI_ANALYTICS(analysis_id)
        );
        console.log("GET_AI_ANALYTICS Response:", response.data); // Log the response here
        return response.data;
      }
      return null; // Handle the case where analysis_id is not set
    },
    enabled: !!analysis_id, // Only fetch when analysis_id is set
  });

  // Fetch all AI analytics using the new endpoint
  const getAllAiAnalytics = useQuery({
    queryKey: ["aiAnalytics", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(APIEndpoints.analytics.GET_ALL_AI_ANALYTICS);
      console.log("All AI Analytics Response:", response.data);
      return response.data;
    },
    enabled: !analysis_id, // Only fetch all analytics if no specific analysis_id is set
  });

  // Trigger a mutation for creating or updating analytics data
  const updateAnalytics = useMutation({
    mutationFn: async (
      credentials: AiAnalyticsQueryTypes["analytics"]["payload"]
    ) => {
      // Handle optional fields by checking if they exist before sending
      const requestData = {
        ...credentials,
        pl_statement: credentials.pl_statement || undefined,  // Optional field
        balance_sheet: credentials.balance_sheet || undefined,  // Optional field
      };

      const response = await api.post<AiAnalyticsQueryTypes["analytics"]["response"]>(
        APIEndpoints.analytics.GET_AI_ANALYTICS(analysis_id),
        requestData // Send the filtered data
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: AiAnalyticsQueryTypes["analytics"]["response"]) => {
      notify("Analytics updated successfully!", { type: "success" });
      invalidateQueries();
    },
  });

  // Add a new mutation for creating new AI analytics data (POST request)
  const createAnalytics = useMutation({
    mutationFn: async (
      credentials: AiAnalyticsQueryTypes["analytics"]["payload"]
    ) => {
      // Handle optional fields by checking if they exist before sending
      const requestData = {
        ...credentials,
        pl_statement: credentials.pl_statement || undefined,  // Optional field
        balance_sheet: credentials.balance_sheet || undefined,  // Optional field
      };

      const response = await api.post<AiAnalyticsQueryTypes["analytics"]["response"]>(
        APIEndpoints.analytics.CREATE_AI_ANALYTICS,
        requestData // Send the filtered data
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message, { type: "error" });
    },
    onSuccess: (data: AiAnalyticsQueryTypes["analytics"]["response"]) => {
      notify("Analytics created successfully!", { type: "success" });
      invalidateQueries(); // Invalidate any queries that might be affected by the new analytics
    },
  });

  // Invalidate the queries when an update or creation is successful
  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["aiAnalytics", auth?.merchant, analysis_id], // Specific analytics query
      ["aiAnalytics", auth?.merchant], // All analytics query
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  return {
    getAiAnalytics,
    getAllAiAnalytics,  // Return the query for fetching all analytics
    updateAnalytics,
    createAnalytics, // Return the new POST mutation
    setAnalysis_id,
  };
}

export default useAiAnalyticsQueries;
