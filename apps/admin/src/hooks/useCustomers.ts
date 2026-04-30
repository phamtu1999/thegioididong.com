import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { customersApi } from "@/lib/api/customers";

export const useCustomers = (params?: { page?: number; pageSize?: number; search?: string }) => {
  const queryClient = useQueryClient();

  // Get all customers
  const customersQuery = useQuery({
    queryKey: ["customers", params],
    queryFn: () => customersApi.getAll(params),
  });

  // Update customer status mutation
  const updateStatusMutation = useMutation({
    mutationFn: (data: { id: string; status: string }) =>
      customersApi.updateStatus(data.id, data.status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });

  return {
    customers: customersQuery.data?.data || [],
    isLoading: customersQuery.isLoading,
    error: customersQuery.error,
    updateStatus: updateStatusMutation.mutateAsync,
    isUpdating: updateStatusMutation.isPending,
  };
};
