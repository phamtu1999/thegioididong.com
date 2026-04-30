"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { ProductForm } from "@/components/forms/ProductForm";
import { Plus, Search, Edit, Trash2, Eye, Package } from "lucide-react";
import { useProducts, useDeleteProduct } from "@/hooks/useProducts";
import Image from "next/image";

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const { data: productsResponse, isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();

  const products = productsResponse?.data || [];

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: any) => {
    // Map backend product structure to form structure if needed
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = (data: any) => {
    console.log("Submit:", data);
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = (productId: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      deleteProduct.mutate(productId);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-gray-500 font-medium">Đang tải danh sách sản phẩm...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý sản phẩm</h1>
          <p className="text-sm text-gray-500 mt-1">
            Tổng cộng {products.length} sản phẩm trong hệ thống
          </p>
        </div>
        <Button onClick={handleAddProduct}>
          <Plus className="h-4 w-4 mr-2" />
          Thêm sản phẩm
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Tìm kiếm sản phẩm theo tên, SKU..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <Button variant="outline">Lọc</Button>
          </div>
        </CardContent>
      </Card>

      {/* Products table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách sản phẩm</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-3 text-center text-sm font-medium text-gray-600 w-16">
                    STT
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Sản phẩm
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Giá cơ bản
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Danh mục
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Thương hiệu
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Trạng thái
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-500">
                      Không tìm thấy sản phẩm nào
                    </td>
                  </tr>
                ) : (
                  products.map((product, index) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 text-center text-sm text-gray-600">
                        {index + 1}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-100">
                            {product.thumbnailUrl ? (
                              <img 
                                src={product.thumbnailUrl} 
                                alt={product.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <Package className="h-6 w-6 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 line-clamp-1">
                              {product.name}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              SKU: {product.skuBase || "N/A"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm font-medium text-gray-900">
                        {product.basePrice?.toLocaleString("vi-VN")} ₫
                      </td>
                      <td className="py-4">
                        <Badge variant="default" className="bg-gray-50">
                          {product.category?.name || "Chưa phân loại"}
                        </Badge>
                      </td>
                      <td className="py-4">
                        <span className="text-sm text-gray-600 font-medium">
                          {product.brand?.name || "N/A"}
                        </span>
                      </td>
                      <td className="py-4">
                        <Badge variant={product.status === "active" ? "success" : "default"}>
                          {product.status === "active" ? "Đang bán" : "Ngừng bán"}
                        </Badge>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            className="rounded-lg p-2 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                            onClick={() => handleEditProduct(product)}
                            title="Chỉnh sửa"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            className="rounded-lg p-2 hover:bg-red-50 hover:text-red-600 transition-colors"
                            onClick={() => handleDelete(product.id)}
                            title="Xóa"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal thêm/sửa sản phẩm */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        title={editingProduct ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}
        size="lg"
      >
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingProduct(null);
          }}
        />
      </Modal>
    </div>
  );
}
