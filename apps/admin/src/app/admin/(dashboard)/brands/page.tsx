"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { BrandForm } from "@/components/forms/BrandForm";
import { Plus, Search, Edit, Trash2, Eye, Award, Filter, Download } from "lucide-react";
import { useBrands } from "@/hooks/useBrands";

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [filterFeatured, setFilterFeatured] = useState<"all" | "featured" | "normal">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  const { brands, isLoading, createBrand, updateBrand, deleteBrand } = useBrands();

  const handleAddBrand = () => {
    setEditingBrand(null);
    setIsModalOpen(true);
  };

  const handleEditBrand = (brand: any) => {
    setEditingBrand(brand);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editingBrand) {
        await updateBrand({ id: editingBrand.id, brand: data });
      } else {
        await createBrand(data);
      }
      setIsModalOpen(false);
      setEditingBrand(null);
      alert(editingBrand ? "Cập nhật thương hiệu thành công!" : "Thêm thương hiệu thành công!");
    } catch (error) {
      console.error("Error submitting brand:", error);
    }
  };

  const handleDelete = (brandId: string) => {
    setDeleteConfirm(brandId);
  };

  const confirmDelete = async () => {
    if (deleteConfirm) {
      try {
        await deleteBrand(deleteConfirm);
        setDeleteConfirm(null);
      } catch (error) {
        console.error("Error deleting brand:", error);
      }
    }
  };

  const toggleSelectBrand = (brandId: string) => {
    setSelectedBrands(prev =>
      prev.includes(brandId)
        ? prev.filter(id => id !== brandId)
        : [...prev, brandId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedBrands.length === filteredBrands.length) {
      setSelectedBrands([]);
    } else {
      setSelectedBrands(filteredBrands.map((b: any) => b.id));
    }
  };

  const filteredBrands = brands.filter((brand: any) => {
    const matchSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || brand.status === filterStatus;
    const matchFeatured =
      filterFeatured === "all" ||
      (filterFeatured === "featured" && brand.isFeatured) ||
      (filterFeatured === "normal" && !brand.isFeatured);

    return matchSearch && matchStatus && matchFeatured;
  });

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-24 bg-white rounded-xl shadow-soft" />
        <div className="h-32 bg-white rounded-xl shadow-soft" />
        <div className="h-96 bg-white rounded-xl shadow-soft" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Thương hiệu</h1>
            <p className="text-sm text-gray-500">
              Quản lý <span className="font-semibold text-gray-900">{brands.length}</span> thương hiệu sản phẩm
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="md" className="shadow-sm hover:shadow-md transition-all">
              <Download className="h-4 w-4 mr-2" />
              Xuất Excel
            </Button>
            <Button onClick={handleAddBrand} size="md" className="gradient-primary shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95">
              <Plus className="h-4 w-4 mr-2" />
              Thêm thương hiệu
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tổng thương hiệu</p>
              <p className="text-3xl font-bold text-gray-900">{brands.length}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center shadow-sm">
              <Award className="h-7 w-7 text-primary-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Thương hiệu nổi bật</p>
              <p className="text-3xl font-bold text-orange-600">{brands.filter((b: any) => b.isFeatured).length}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center shadow-sm">
              <Award className="h-7 w-7 text-orange-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tổng sản phẩm</p>
              <p className="text-3xl font-bold text-green-600">
                {brands.reduce((sum: number, b: any) => sum + (b.productCount || 0), 0)}
              </p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center shadow-sm">
              <Award className="h-7 w-7 text-green-600" strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-xl shadow-card p-4 border border-gray-100">
        <div className="flex gap-3">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                placeholder="Tìm kiếm thương hiệu..."
                className="pl-10 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <select
            className="h-10 rounded-lg border border-gray-300 px-4 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="active">Hoạt động</option>
            <option value="inactive">Ngừng hoạt động</option>
          </select>
          <select
            className="h-10 rounded-lg border border-gray-300 px-4 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            value={filterFeatured}
            onChange={(e) => setFilterFeatured(e.target.value as any)}
          >
            <option value="all">Tất cả</option>
            <option value="featured">Nổi bật</option>
            <option value="normal">Thường</option>
          </select>
        </div>
      </div>

      {/* Bulk action bar */}
      {selectedBrands.length > 0 && (
        <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 flex items-center justify-between shadow-card animate-in slide-in-from-top">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary-900">
              Đã chọn {selectedBrands.length} thương hiệu
            </span>
            <button
              onClick={() => setSelectedBrands([])}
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
                checked={selectedBrands.length === filteredBrands.length && filteredBrands.length > 0}
                onChange={toggleSelectAll}
              />
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              STT
            </div>
            <div className="col-span-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Thương hiệu
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Quốc gia
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Sản phẩm
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Nổi bật
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Trạng thái
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Thao tác
            </div>
          </div>
        </div>

        {/* Table body */}
        <div className="divide-y divide-gray-100">
          {filteredBrands.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Award className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-900 font-semibold mb-1">Chưa có thương hiệu nào</p>
              <p className="text-sm text-gray-500">Thêm thương hiệu đầu tiên để bắt đầu</p>
            </div>
          ) : (
            filteredBrands.map((brand: any, index: number) => (
              <div key={brand.id} className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 group">
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Checkbox */}
                  <div className="col-span-1">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      checked={selectedBrands.includes(brand.id)}
                      onChange={() => toggleSelectBrand(brand.id)}
                    />
                  </div>

                  {/* STT */}
                  <div className="col-span-1 text-center text-sm text-gray-600">
                    {index + 1}
                  </div>

                  {/* Brand info */}
                  <div className="col-span-3">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-14 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all overflow-hidden">
                        {brand.logoUrl ? (
                          <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-contain p-1" />
                        ) : (
                          <Award className="h-7 w-7 text-gray-400" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-gray-900 line-clamp-1 mb-1 group-hover:text-primary-600 transition-colors">
                          {brand.name}
                        </p>
                        <p className="text-xs text-gray-500">{brand.slug}</p>
                      </div>
                    </div>
                  </div>

                  {/* Country */}
                  <div className="col-span-1">
                    <p className="text-sm text-gray-700">{brand.country || "N/A"}</p>
                  </div>

                  {/* Product count */}
                  <div className="col-span-1">
                    <p className="text-sm font-semibold text-gray-900">{brand.productCount || 0}</p>
                  </div>

                  {/* Featured */}
                  <div className="col-span-1">
                    {brand.isFeatured ? (
                      <Badge className="bg-orange-50 text-orange-700 border border-orange-200 font-medium">
                        Nổi bật
                      </Badge>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </div>

                  {/* Status */}
                  <div className="col-span-2">
                    <Badge
                      className={
                        brand.status === "active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold"
                          : "bg-gray-100 text-gray-600 border border-gray-200"
                      }
                    >
                      {brand.status === "active" ? "Hoạt động" : "Ngừng"}
                    </Badge>
                  </div>

                  {/* Actions */}
                  <div className="col-span-2">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        title="Xem"
                      >
                        <Eye className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                      <button
                        className="rounded-lg p-2 hover:bg-primary-50 hover:text-primary-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        onClick={() => handleEditBrand(brand)}
                        title="Sửa"
                      >
                        <Edit className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                      <button
                        className="rounded-lg p-2 hover:bg-red-50 hover:text-red-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        onClick={() => handleDelete(brand.id)}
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

      {/* Modal thêm/sửa */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBrand(null);
        }}
        title={editingBrand ? "Sửa thương hiệu" : "Thêm thương hiệu mới"}
        size="md"
      >
        <BrandForm
          initialData={editingBrand}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingBrand(null);
          }}
        />
      </Modal>

      {/* Delete Confirmation */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Xác nhận xóa" size="sm">
        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 font-medium">⚠️ Bạn có chắc chắn muốn xóa thương hiệu này?</p>
            <p className="text-xs text-red-600 mt-1">Hành động này không thể hoàn tác.</p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
              Hủy
            </Button>
            <Button onClick={confirmDelete} className="gradient-danger shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95">
              <Trash2 className="h-4 w-4 mr-2" />
              Xóa
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
