import { apiClient } from "./client";
import type { ApiResponse, Category } from "@/types/api";

export const categoriesApi = {
  // Get all categories
  getAll: async () => {
    const { data } = await apiClient.get<ApiResponse<Category[]>>("/categories");
    return data;
  },

  // Get category by ID
  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Category>>(`/categories/${id}`);
    return data;
  },

  // Create category
  create: async (category: Partial<Category>) => {
    const { data } = await apiClient.post<ApiResponse<Category>>("/categories", category);
    return data;
  },

  // Update category
  update: async (id: string, category: Partial<Category>) => {
    const { data } = await apiClient.put<ApiResponse<Category>>(`/categories/${id}`, category);
    return data;
  },

  // Delete category
  delete: async (id: string) => {
    const { data } = await apiClient.delete<ApiResponse<void>>(`/categories/${id}`);
    return data;
  },
};
