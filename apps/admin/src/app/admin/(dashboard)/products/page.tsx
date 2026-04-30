"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { ProductForm } from "@/components/forms/ProductForm";
import { Plus, Search, Edit, Trash2, Eye, Package, Filter, Download, X } from "lucide-react";
import { useProducts, useDeleteProduct, useCreateProduct, useUpdateProduct } from "@/hooks/useProducts";
import Image from "next/image";
import { formatCurrency } from "@/lib/formatters";

export default function AdminProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const { data: productsResponse, isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const products = productsResponse?.data || [];

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editingProduct) {
        await updateProduct.mutateAsync({ id: editingProduct.id, product: data });
      } else {
        await createProduct.mutateAsync(data);
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      alert(editingProduct ? "Cập nhật sản phẩm thành công!" : "Thêm sản phẩm thành công!");
    } catch (error: any) {
      console.error("Error submitting product:", error);
    }
  };

  const handleDelete = (productId: string) => {
    setDeleteConfirm(productId);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteProduct.mutate(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const toggleSelectProduct = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === products.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(products.map((p: any) => p.id));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-24 bg-white rounded-xl shadow-soft" />
        <div className="h-20 bg-white rounded-xl shadow-soft" />
        <div className="h-96 bg-white rounded-xl shadow-soft" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header with depth */}
      <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Quản lý sản phẩm</h1>
            <p className="text-sm text-gray-500">
              Tổng cộng <span className="font-semibold text-gray-900">{products.length}</span> sản phẩm trong hệ thống
            </p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              size="md"
              className="shadow-sm hover:shadow-md transition-all"
            >
              <Download className="h-4 w-4 mr-2" />
              Xuất Excel
            </Button>
            <Button 
              onClick={handleAddProduct} 
              size="md" 
              className="gradient-primary shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="h-4 w-4 mr-2" />
              Thêm sản phẩm
            </Button>
          </div>
        </div>
      </div>

      {/* Toolbar with background */}
      <div className="bg-white rounded-xl shadow-card p-4 border border-gray-100">
        <div className="flex gap-3">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                placeholder="Tìm kiếm theo tên, SKU..."
                className="pl-10 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <Button 
            variant="outline" 
            className="gap-2 hover:bg-gray-50 transition-all"
          >
            <Filter className="h-4 w-4" />
            Lọc
          </Button>
        </div>
      </div>

      {/* Bulk action bar */}
      {selectedProducts.length > 0 && (
        <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 flex items-center justify-between shadow-card animate-in slide-in-from-top">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary-900">
              Đã chọn {selectedProducts.length} sản phẩm
            </span>
            <button
              onClick={() => setSelectedProducts([])}
              className="text-sm text-primary-700 hover:text-primary-900 font-medium"
            >
              Bỏ chọn
            </button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Xuất Excel
            </Button>
            <Button variant="danger" size="sm" className="gradient-danger">
              <Trash2 className="h-4 w-4 mr-2" />
              Xóa đã chọn
            </Button>
          </div>
        </div>
      )}

      {/* Card-like table */}
      <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
        {/* Table header */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 px-6 py-4">
          <div className="grid grid-cols-12 gap-4 items-center">
            <div className="col-span-1 flex items-center">
              <input 
                type="checkbox" 
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                checked={selectedProducts.length === products.length && products.length > 0}
                onChange={toggleSelectAll}
              />
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              STT
            </div>
            <div className="col-span-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Sản phẩm
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Giá
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Danh mục
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Trạng thái
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Thao tác
            </div>
          </div>
        </div>

        {/* Table body with card-like rows */}
        <div className="divide-y divide-gray-100">
          {products.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Package className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-900 font-semibold mb-1">Chưa có sản phẩm nào</p>
              <p className="text-sm text-gray-500">Thêm sản phẩm đầu tiên để bắt đầu</p>
            </div>
          ) : (
            products.map((product: any, index: number) => (
              <div
                key={product.id}
                className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 group cursor-pointer"
              >
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Checkbox */}
                  <div className="col-span-1">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleSelectProduct(product.id)}
                    />
                  </div>

                  {/* STT */}
                  <div className="col-span-1 text-center text-sm text-gray-600">
                    {index + 1}
                  </div>

                  {/* Product info */}
                  <div className="col-span-3">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 rounded-xl bg-white border-2 border-gray-100 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-sm group-hover:shadow-md transition-all">
                        {product.thumbnailUrl ? (
                          <img
                            src={product.thumbnailUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Package className="h-7 w-7 text-gray-300" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-gray-900 line-clamp-1 mb-1 group-hover:text-primary-600 transition-colors">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500 font-mono">
                          SKU: {product.skuBase || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2">
                    <p className="text-base font-bold text-red-600">
                      {formatCurrency(product.basePrice)}
                    </p>
                  </div>

                  {/* Category */}
                  <div className="col-span-2">
                    <Badge className="bg-blue-50 text-blue-700 border border-blue-200 font-medium px-3 py-1">
                      {product.category?.name || "Chưa phân loại"}
                    </Badge>
                  </div>

                  {/* Status */}
                  <div className="col-span-2">
                    <Badge
                      className={
                        product.status === "active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-3 py-1.5"
                          : "bg-gray-100 text-gray-600 border border-gray-200 font-medium px-3 py-1.5"
                      }
                    >
                      {product.status === "active" ? "Đang bán" : "Ngừng bán"}
                    </Badge>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        title="Xem chi tiết"
                      >
                        <Eye className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                      <button
                        className="rounded-lg p-2 hover:bg-primary-50 hover:text-primary-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        onClick={() => handleEditProduct(product)}
                        title="Chỉnh sửa"
                      >
                        <Edit className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                      <button
                        className="rounded-lg p-2 hover:bg-red-50 hover:text-red-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        onClick={() => handleDelete(product.id)}
                        title="Xóa"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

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
          isLoading={createProduct.isPending || updateProduct.isPending}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Xác nhận xóa sản phẩm"
        size="sm"
      >
        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 font-medium">
              ⚠️ Bạn có chắc chắn muốn xóa sản phẩm này?
            </p>
            <p className="text-xs text-red-600 mt-1">
              Hành động này không thể hoàn tác.
            </p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button 
              variant="outline" 
              onClick={() => setDeleteConfirm(null)}
              className="hover:bg-gray-50"
            >
              Hủy
            </Button>
            <Button
              onClick={confirmDelete}
              className="gradient-danger shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Xóa sản phẩm
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
