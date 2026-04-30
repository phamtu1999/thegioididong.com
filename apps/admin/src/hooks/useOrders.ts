import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ordersApi } from "@/lib/api/orders";

export const useOrders = (params?: { status?: string; page?: number; pageSize?: number }) => {
  const queryClient = useQueryClient();

  // Get all orders
  const ordersQuery = useQuery({
    queryKey: ["orders", params],
    queryFn: () => ordersApi.getAll(params),
  });

  // Update order status mutation
  const updateStatusMutation = useMutation({
    mutationFn: (data: { id: string; status: string }) =>
      ordersApi.updateStatus(data.id, data.status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  // Cancel order mutation
  const cancelOrderMutation = useMutation({
    mutationFn: (data: { id: string; reason: string }) =>
      ordersApi.cancel(data.id, data.reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  return {
    orders: ordersQuery.data?.data || [],
    isLoading: ordersQuery.isLoading,
    error: ordersQuery.error,
    updateStatus: updateStatusMutation.mutateAsync,
    cancelOrder: cancelOrderMutation.mutateAsync,
    isUpdating: updateStatusMutation.isPending,
    isCancelling: cancelOrderMutation.isPending,
  };
};
