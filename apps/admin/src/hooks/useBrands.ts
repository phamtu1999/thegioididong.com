import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { brandsApi } from "@/lib/api/brands";
import type { Brand } from "@/types/api";

export const useBrands = () => {
  const queryClient = useQueryClient();

  // Get all brands
  const brandsQuery = useQuery({
    queryKey: ["brands"],
    queryFn: brandsApi.getAll,
  });

  // Create brand mutation
  const createBrandMutation = useMutation({
    mutationFn: brandsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
  });

  // Update brand mutation
  const updateBrandMutation = useMutation({
    mutationFn: (data: { id: string; brand: Partial<Brand> }) =>
      brandsApi.update(data.id, data.brand),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
  });

  // Delete brand mutation
  const deleteBrandMutation = useMutation({
    mutationFn: brandsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["brands"] });
    },
  });

  return {
    brands: brandsQuery.data?.data || [],
    isLoading: brandsQuery.isLoading,
    error: brandsQuery.error,
    createBrand: createBrandMutation.mutateAsync,
    updateBrand: updateBrandMutation.mutateAsync,
    deleteBrand: deleteBrandMutation.mutateAsync,
    isCreating: createBrandMutation.isPending,
    isUpdating: updateBrandMutation.isPending,
    isDeleting: deleteBrandMutation.isPending,
  };
};
