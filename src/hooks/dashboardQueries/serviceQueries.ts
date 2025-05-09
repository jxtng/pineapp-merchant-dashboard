import api from "@/src/api/axios";
import { APIEndpoints } from "@/src/api/endpoints";
import { ServiceOption } from "@/src/api/types";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";

interface ServicePayload {
  category: string;
  service_option: string;
  service_id: string;
  description: string;
  price: number;
  image: string;
  delivery_time: string;
  availability: boolean;
}

interface CustomerServiceRequestPayload {
  services: Array<{
    id: string;
    quantity: number;
  }>;
  customer: {
    name: string;
    room: string;
    type: string;
  };
}

// Define interface for service request query params
interface ServiceQueryParams {
  page?: number;
  limit?: number;
  category?: string;
  availability?: boolean;
}

function useServiceQueries() {
  const auth: any = useAtomValue(authAtom);
  const queryClient = useQueryClient();

  // Get all service categories
  const allServiceCategories = useQuery({
    queryKey: ["serviceCategories", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.services.CATEGORY(auth?.merchant)
      );
      return response.data;
    },
    select: (data) => {
      if (data?.categories) {
        return data.categories.map((category: any) => ({
          ...category,
          label: category.name,
        }));
      }
      return [];
    },
  });

  // Get single service category - using a query factory pattern
  const getServiceCategory = (categoryId: string | undefined) => {
    return queryClient.fetchQuery({
      queryKey: ["serviceCategory", auth?.merchant, categoryId],
      queryFn: async () => {
        if (!categoryId) return null;
        const response = await api.get(
          APIEndpoints.services.SINGLE_CATEGORY(auth?.merchant, categoryId)
        );
        return response.data;
      },
    });
  };

  // Create service category
  const createServiceCategory = useMutation({
    mutationFn: async (payload: {
      name: string;
      description: string;
      icon: string;
      options: ServiceOption[];
    }) => {
      const response = await api.post(
        APIEndpoints.services.CATEGORY(auth?.merchant),
        payload
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to create service category", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service category created successfully!", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  // Update service category
  const updateServiceCategory = useMutation({
    mutationFn: async ({
      categoryId,
      ...payload
    }: {
      categoryId: string;
      name: string;
      description: string;
      icon: string;
    }) => {
      const response = await api.put(
        APIEndpoints.services.SINGLE_CATEGORY(auth?.merchant, categoryId),
        payload
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to update service category", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service category updated successfully!", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  // Delete service category
  const deleteServiceCategory = useMutation({
    mutationFn: async (categoryId: string) => {
      const response = await api.delete(
        APIEndpoints.services.SINGLE_CATEGORY(auth?.merchant, categoryId)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to delete service category", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service category deleted successfully!", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  // Add option to service category
  const addServiceOption = useMutation({
    mutationFn: async ({
      categoryId,
      option,
    }: {
      categoryId: string;
      option: {
        name: string;
        price: number;
      };
    }) => {
      const response = await api.post(
        APIEndpoints.services.SERVICE_OPTIONS(auth?.merchant, categoryId),
        option
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to add service option", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service option added successfully!", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  // Update service option
  const updateServiceOption = useMutation({
    mutationFn: async ({
      categoryId,
      optionId,
      ...payload
    }: {
      categoryId: string;
      optionId: string;
      name: string;
      price: number;
    }) => {
      const response = await api.put(
        APIEndpoints.services.SINGLE_OPTION(
          auth?.merchant,
          categoryId,
          optionId
        ),
        payload
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to update service option", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service option updated successfully!", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  // Delete service option
  const deleteServiceOption = useMutation({
    mutationFn: async ({
      categoryId,
      optionId,
    }: {
      categoryId: string;
      optionId: string;
    }) => {
      const response = await api.delete(
        APIEndpoints.services.SINGLE_OPTION(
          auth?.merchant,
          categoryId,
          optionId
        )
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to delete service option", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service option deleted successfully!", {
        type: "success",
      });
      invalidateQueries();
    },
  });

  // Generate service ID
  const generateServiceId = useMutation({
    mutationFn: async () => {
      const response = await api.get(
        APIEndpoints.services.GENERATE_SERVICE_ID(auth?.merchant)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to generate service ID", {
        type: "error",
      });
    },
  });

  // Get all services
  const allServices = useQuery({
    queryKey: ["services", auth?.merchant],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.services.SERVICES(auth?.merchant)
      );
      return response.data;
    },
  });

  // Get services with pagination and filters
  const servicesWithFilters = useQuery({
    queryKey: [
      "servicesWithFilters",
      auth?.merchant,
      1,
      20,
      undefined,
      undefined,
    ],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.services.SERVICES(auth?.merchant)
      );
      return response.data;
    },
    enabled: false, // Disabled by default, will be enabled when called with useServicesWithFilters
  });

  // Get single service
  const singleService = useQuery({
    queryKey: ["service", auth?.merchant, ""],
    queryFn: async () => {
      return null;
    },
    enabled: false, // Disabled by default, will be enabled when called with useSingleService
  });

  // Get all service requests
  const serviceRequests = useQuery({
    queryKey: ["serviceRequests", auth?.merchant, 1, 20],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.services.SERVICE_REQUESTS(auth?.merchant),
        { params: { page: 1, limit: 20 } }
      );
      return response.data;
    },
    enabled: false, // Disabled by default, will be enabled when called with useServiceRequests
  });

  // Get single service request
  const singleServiceRequest = useQuery({
    queryKey: ["serviceRequest", auth?.merchant, ""],
    queryFn: async () => {
      return null;
    },
    enabled: false, // Disabled by default, will be enabled when called with useSingleServiceRequest
  });

  // Create service
  const createService = useMutation({
    mutationFn: async (payload: ServicePayload) => {
      const response = await api.post(
        APIEndpoints.services.SERVICES(auth?.merchant),
        payload
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to create service", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service created successfully!", {
        type: "success",
      });
      invalidateServiceQueries();
    },
  });

  // Update service
  const updateService = useMutation({
    mutationFn: async ({
      serviceId,
      ...payload
    }: {
      serviceId: string;
    } & ServicePayload) => {
      const response = await api.put(
        APIEndpoints.services.SINGLE_SERVICE(auth?.merchant, serviceId),
        payload
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to update service", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service updated successfully!", {
        type: "success",
      });
      invalidateServiceQueries();
    },
  });

  // Delete service
  const deleteService = useMutation({
    mutationFn: async (serviceId: string) => {
      const response = await api.delete(
        APIEndpoints.services.SINGLE_SERVICE(auth?.merchant, serviceId)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to delete service", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service deleted successfully!", {
        type: "success",
      });
      invalidateServiceQueries();
    },
  });

  // Delete service request
  const deleteServiceRequest = useMutation({
    mutationFn: async (requestId: string) => {
      const response = await api.delete(
        APIEndpoints.services.SINGLE_SERVICE_REQUEST(auth?.merchant, requestId)
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to delete service request", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service request deleted successfully!", {
        type: "success",
      });
      queryClient.invalidateQueries({
        queryKey: ["serviceRequests", auth?.merchant],
      });
    },
  });

  // Create customer service request
  const createCustomerServiceRequest = useMutation({
    mutationFn: async (payload: CustomerServiceRequestPayload) => {
      const response = await api.post(
        APIEndpoints.services.SERVICE_REQUESTS(auth?.merchant),
        payload
      );
      return response.data;
    },
    onError: (error: any) => {
      notify(error.message || "Failed to create service request", {
        type: "error",
      });
    },
    onSuccess: (data) => {
      notify(data.message || "Service request created successfully!", {
        type: "success",
      });
      queryClient.invalidateQueries({
        queryKey: ["serviceRequests", auth?.merchant],
      });
    },
  });

  // Helper functions for pagination and filters
  const getServices = (params: ServiceQueryParams = {}) => {
    const { page = 1, limit = 20, category, availability } = params;

    return queryClient.fetchQuery({
      queryKey: [
        "servicesWithFilters",
        auth?.merchant,
        page,
        limit,
        category,
        availability,
      ],
      queryFn: async () => {
        const queryParams: any = { page, limit };
        if (category) queryParams.category = category;
        if (availability !== undefined) queryParams.availability = availability;

        const response = await api.get(
          APIEndpoints.services.SERVICES(auth?.merchant),
          { params: queryParams }
        );
        return response.data;
      },
    });
  };

  // Get single service with ID
  const getSingleService = (serviceId: string) => {
    if (!serviceId) return null;

    return queryClient.fetchQuery({
      queryKey: ["service", auth?.merchant, serviceId],
      queryFn: async () => {
        const response = await api.get(
          APIEndpoints.services.SINGLE_SERVICE(auth?.merchant, serviceId)
        );
        return response.data;
      },
    });
  };

  // Get service requests with pagination
  const getServiceRequests = (page = 1, limit = 20) => {
    return queryClient.fetchQuery({
      queryKey: ["serviceRequests", auth?.merchant, page, limit],
      queryFn: async () => {
        const response = await api.get(
          APIEndpoints.services.SERVICE_REQUESTS(auth?.merchant),
          { params: { page, limit } }
        );
        return response.data;
      },
    });
  };

  // Get single service request with ID
  const getSingleServiceRequest = (requestId: string) => {
    if (!requestId) return null;

    return queryClient.fetchQuery({
      queryKey: ["serviceRequest", auth?.merchant, requestId],
      queryFn: async () => {
        const response = await api.get(
          APIEndpoints.services.SINGLE_SERVICE_REQUEST(
            auth?.merchant,
            requestId
          )
        );
        return response.data;
      },
    });
  };

  // Invalidate category and options queries
  const invalidateQueries = () => {
    const queryKeysToInvalidate = [
      ["serviceCategories", auth?.merchant],
      ["serviceCategory", auth?.merchant],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  // Invalidate service queries
  const invalidateServiceQueries = () => {
    const queryKeysToInvalidate = [
      ["services", auth?.merchant],
      ["service", auth?.merchant],
    ];
    queryKeysToInvalidate.forEach((key) => {
      queryClient.invalidateQueries({ queryKey: key });
    });
  };

  return {
    allServiceCategories,
    getServiceCategory,
    createServiceCategory,
    updateServiceCategory,
    deleteServiceCategory,
    addServiceOption,
    updateServiceOption,
    deleteServiceOption,
    generateServiceId,
    allServices,
    getServices,
    getSingleService,
    createService,
    updateService,
    deleteService,
    getServiceRequests,
    getSingleServiceRequest,
    deleteServiceRequest,
    createCustomerServiceRequest,
  };
}

// Custom hook for fetching a single service category
export function useServiceCategory(categoryId: string | undefined) {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["serviceCategory", auth?.merchant, categoryId],
    queryFn: async () => {
      if (!categoryId) return null;
      const response = await api.get(
        APIEndpoints.services.SINGLE_CATEGORY(auth?.merchant, categoryId)
      );
      return response.data;
    },
    enabled: !!categoryId && !!auth?.merchant,
  });
}

// Custom hook for fetching services with filters
export function useServicesWithFilters(params: ServiceQueryParams = {}) {
  const auth: any = useAtomValue(authAtom);
  const { page = 1, limit = 20, category, availability } = params;

  return useQuery({
    queryKey: [
      "servicesWithFilters",
      auth?.merchant,
      page,
      limit,
      category,
      availability,
    ],
    queryFn: async () => {
      const queryParams: any = { page, limit };
      if (category) queryParams.category = category;
      if (availability !== undefined) queryParams.availability = availability;

      const response = await api.get(
        APIEndpoints.services.SERVICES(auth?.merchant),
        { params: queryParams }
      );
      return response.data;
    },
  });
}

// Custom hook for fetching a single service
export function useSingleService(serviceId: string | undefined) {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["service", auth?.merchant, serviceId],
    queryFn: async () => {
      if (!serviceId) return null;
      const response = await api.get(
        APIEndpoints.services.SINGLE_SERVICE(auth?.merchant, serviceId)
      );
      return response.data;
    },
    enabled: !!serviceId && !!auth?.merchant,
  });
}

// Custom hook for fetching service requests with pagination
export function useServiceRequests(page = 1, limit = 20) {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["serviceRequests", auth?.merchant, page, limit],
    queryFn: async () => {
      const response = await api.get(
        APIEndpoints.services.SERVICE_REQUESTS(auth?.merchant),
        { params: { page, limit } }
      );
      return response.data;
    },
  });
}

// Custom hook for fetching a single service request
export function useSingleServiceRequest(requestId: string | undefined) {
  const auth: any = useAtomValue(authAtom);

  return useQuery({
    queryKey: ["serviceRequest", auth?.merchant, requestId],
    queryFn: async () => {
      if (!requestId) return null;
      const response = await api.get(
        APIEndpoints.services.SINGLE_SERVICE_REQUEST(auth?.merchant, requestId)
      );
      return response.data;
    },
    enabled: !!requestId && !!auth?.merchant,
  });
}

export default useServiceQueries;
