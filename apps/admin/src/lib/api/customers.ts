import { apiClient } from "./client";
import type { ApiResponse, User } from "@/types/api";

export const customersApi = {
  // Get all customers
  getAll: async (params?: { page?: number; pageSize?: number; search?: string }) => {
    const { data } = await apiClient.get<ApiResponse<User[]>>("/users/customers", { params });
    return data;
  },

  // Get customer by ID
  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
    return data;
  },

  // Update customer status
  updateStatus: async (id: string, status: string) => {
    const { data } = await apiClient.patch<ApiResponse<User>>(`/users/${id}/status`, { status });
    return data;
  },
};
