import { apiClient } from "./client";
import type { ApiResponse, Product, ProductSku } from "@/types/api";

export const productsApi = {
  // Get all products
  getAll: async (params?: { categoryId?: string; brandId?: string }) => {
    const { data } = await apiClient.get<ApiResponse<Product[]>>("/products", { params });
    return data;
  },

  // Get product by ID
  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
    return data;
  },

  // Create product
  create: async (product: Partial<Product>) => {
    const { data } = await apiClient.post<ApiResponse<Product>>("/products", product);
    return data;
  },

  // Update product
  update: async (id: string, product: Partial<Product>) => {
    const { data } = await apiClient.put<ApiResponse<Product>>(`/products/${id}`, product);
    return data;
  },

  // Delete product
  delete: async (id: string) => {
    const { data } = await apiClient.delete<ApiResponse<void>>(`/products/${id}`);
    return data;
  },

  // Get product SKUs
  getSkus: async (productId: string) => {
    const { data } = await apiClient.get<ApiResponse<ProductSku[]>>(`/products/${productId}/skus`);
    return data;
  },
};
