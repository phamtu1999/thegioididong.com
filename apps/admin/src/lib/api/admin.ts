import { apiClient } from "./client";
import type { ApiResponse } from "@/types/api";

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
}

export const adminApi = {
  getStats: async () => {
    const { data } = await apiClient.get<ApiResponse<DashboardStats>>("/admin/dashboard/stats");
    return data;
  },
};
