import { apiClient } from "./client";
import type { ApiResponse, Brand } from "@/types/api";

export const brandsApi = {
  // Get all brands
  getAll: async () => {
    const { data } = await apiClient.get<ApiResponse<Brand[]>>("/brands");
    return data;
  },

  // Get brand by ID
  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Brand>>(`/brands/${id}`);
    return data;
  },

  // Create brand
  create: async (brand: Partial<Brand>) => {
    const { data } = await apiClient.post<ApiResponse<Brand>>("/brands", brand);
    return data;
  },

  // Update brand
  update: async (id: string, brand: Partial<Brand>) => {
    const { data } = await apiClient.put<ApiResponse<Brand>>(`/brands/${id}`, brand);
    return data;
  },

  // Delete brand
  delete: async (id: string) => {
    const { data } = await apiClient.delete<ApiResponse<void>>(`/brands/${id}`);
    return data;
  },
};
