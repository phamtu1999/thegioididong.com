import { apiClient } from "./client";
import type { ApiResponse, Order } from "@/types/api";

export const ordersApi = {
  // Get all orders
  getAll: async (params?: { status?: string; page?: number; pageSize?: number }) => {
    const { data } = await apiClient.get<ApiResponse<Order[]>>("/orders", { params });
    return data;
  },

  // Get order by ID
  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return data;
  },

  // Update order status
  updateStatus: async (id: string, status: string) => {
    const { data } = await apiClient.patch<ApiResponse<Order>>(`/orders/${id}/status`, { status });
    return data;
  },

  // Cancel order
  cancel: async (id: string, reason: string) => {
    const { data } = await apiClient.post<ApiResponse<Order>>(`/orders/${id}/cancel`, { reason });
    return data;
  },
};
