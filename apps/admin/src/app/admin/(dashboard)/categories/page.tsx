"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { CategoryForm } from "@/components/forms/CategoryForm";
import { Plus, Search, Edit, Trash2, Eye, FolderTree, Filter, Download } from "lucide-react";

import { useCategories } from "@/hooks/useCategories";

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { 
    categories, 
    isLoading, 
    createCategory, 
    updateCategory, 
    deleteCategory 
  } = useCategories();

  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: any) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: any) => {
    try {
      if (editingCategory) {
        await updateCategory({ id: editingCategory.id, category: data });
      } else {
        await createCategory(data);
      }
      setIsModalOpen(false);
      setEditingCategory(null);
      alert(editingCategory ? "Cập nhật danh mục thành công!" : "Thêm danh mục thành công!");
    } catch (error) {
      console.error("Error submitting category:", error);
    }
  };

  const handleDelete = (categoryId: string) => {
    setDeleteConfirm(categoryId);
  };

  const confirmDelete = async () => {
    if (deleteConfirm) {
      try {
        await deleteCategory(deleteConfirm);
        setDeleteConfirm(null);
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }
  };

  const toggleSelectCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleSelectAll = () => {
    const allCategoryIds = categoryTree.flatMap((parent: any) => [
      parent.id,
      ...parent.children.map((child: any) => child.id)
    ]);
    
    if (selectedCategories.length === allCategoryIds.length) {
      setSelectedCategories([]);
    } else {
      setSelectedCategories(allCategoryIds);
    }
  };

  // Lọc categories theo search
  const filteredCategories = categories.filter((cat: any) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Tạo cấu trúc cây
  const getCategoryTree = () => {
    const parentCategories = filteredCategories.filter((cat: any) => !cat.parentId);
    return parentCategories.map((parent: any) => ({
      ...parent,
      children: filteredCategories.filter((cat: any) => cat.parentId === parent.id),
    }));
  };

  const categoryTree = getCategoryTree();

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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Danh mục</h1>
            <p className="text-sm text-gray-500">
              Quản lý <span className="font-semibold text-gray-900">{categories.length}</span> danh mục sản phẩm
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
              onClick={handleAddCategory} 
              size="md" 
              className="gradient-primary shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <Plus className="h-4 w-4 mr-2" />
              Thêm danh mục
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
                placeholder="Tìm kiếm danh mục..."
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
      {selectedCategories.length > 0 && (
        <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 flex items-center justify-between shadow-card animate-in slide-in-from-top">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary-900">
              Đã chọn {selectedCategories.length} danh mục
            </span>
            <button
              onClick={() => setSelectedCategories([])}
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
                checked={selectedCategories.length > 0 && selectedCategories.length === categoryTree.flatMap((p: any) => [p.id, ...p.children.map((c: any) => c.id)]).length}
                onChange={toggleSelectAll}
              />
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              STT
            </div>
            <div className="col-span-3 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Danh mục
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Slug
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Mô tả
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Số sản phẩm
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              Thứ tự
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Trạng thái
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Thao tác
            </div>
          </div>
        </div>

        {/* Table body with card-like rows */}
        <div className="divide-y divide-gray-100">
          {categoryTree.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <FolderTree className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-900 font-semibold mb-1">Chưa có danh mục nào</p>
              <p className="text-sm text-gray-500">Thêm danh mục đầu tiên để bắt đầu</p>
            </div>
          ) : (
            categoryTree.map((parent, parentIndex) => (
              <React.Fragment key={parent.id}>
                {/* Parent category */}
                <div className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 group">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-1 text-center text-sm font-semibold text-gray-900">
                      {parentIndex + 1}
                    </div>
                    <div className="col-span-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all overflow-hidden">
                          {parent.imageUrl ? (
                            <img src={parent.imageUrl} alt={parent.name} className="w-full h-full object-contain" />
                          ) : (
                            <FolderTree className="h-6 w-6 text-primary-600" strokeWidth={2} />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {parent.name}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-2 text-sm text-gray-600 font-mono">
                      {parent.slug}
                    </div>
                    <div className="col-span-2 text-sm text-gray-600 line-clamp-1">
                      {parent.description || "-"}
                    </div>
                    <div className="col-span-1 text-right text-sm font-semibold text-gray-900">
                      {parent.productCount || 0}
                    </div>
                    <div className="col-span-1 text-center text-sm text-gray-600">
                      {parent.order || 0}
                    </div>
                    <div className="col-span-1">
                      <Badge
                        className={
                          parent.status === "active"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-3 py-1.5"
                            : "bg-gray-100 text-gray-600 border border-gray-200 font-medium px-3 py-1.5"
                        }
                      >
                        {parent.status === "active" ? "Hoạt động" : "Ngừng"}
                      </Badge>
                    </div>
                    <div className="col-span-1">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                          title="Xem"
                        >
                          <Eye className="h-4 w-4" strokeWidth={2.5} />
                        </button>
                        <button
                          className="rounded-lg p-2 hover:bg-primary-50 hover:text-primary-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                          onClick={() => handleEditCategory(parent)}
                          title="Sửa"
                        >
                          <Edit className="h-4 w-4" strokeWidth={2.5} />
                        </button>
                        <button
                          className="rounded-lg p-2 hover:bg-red-50 hover:text-red-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                          onClick={() => handleDelete(parent.id)}
                          title="Xóa"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Child categories */}
                {parent.children.map((child: any, childIndex: number) => (
                  <div
                    key={child.id}
                    className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 group bg-gray-25"
                  >
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-1 text-center text-sm text-gray-500">
                        {parentIndex + 1}.{childIndex + 1}
                      </div>
                      <div className="col-span-3">
                        <div className="flex items-center gap-3 pl-8">
                          <div className="h-10 w-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all overflow-hidden">
                            {child.imageUrl ? (
                              <img src={child.imageUrl} alt={child.name} className="w-full h-full object-contain" />
                            ) : (
                              <FolderTree className="h-5 w-5 text-gray-500" strokeWidth={2} />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                              {child.name}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-2 text-sm text-gray-600 font-mono">
                        {child.slug}
                      </div>
                      <div className="col-span-2 text-sm text-gray-600 line-clamp-1">
                        {child.description || "-"}
                      </div>
                      <div className="col-span-1 text-right text-sm font-medium text-gray-900">
                        {child.productCount || 0}
                      </div>
                      <div className="col-span-1 text-center text-sm text-gray-600">
                        {child.order || 0}
                      </div>
                      <div className="col-span-1">
                        <Badge
                          className={
                            child.status === "active"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-3 py-1.5"
                              : "bg-gray-100 text-gray-600 border border-gray-200 font-medium px-3 py-1.5"
                          }
                        >
                          {child.status === "active" ? "Hoạt động" : "Ngừng"}
                        </Badge>
                      </div>
                      <div className="col-span-1">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                            title="Xem"
                          >
                            <Eye className="h-4 w-4" strokeWidth={2.5} />
                          </button>
                          <button
                            className="rounded-lg p-2 hover:bg-primary-50 hover:text-primary-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                            onClick={() => handleEditCategory(child)}
                            title="Sửa"
                          >
                            <Edit className="h-4 w-4" strokeWidth={2.5} />
                          </button>
                          <button
                            className="rounded-lg p-2 hover:bg-red-50 hover:text-red-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                            onClick={() => handleDelete(child.id)}
                            title="Xóa"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </React.Fragment>
            ))
          )}
        </div>
      </div>

      {/* Modal thêm/sửa danh mục */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        title={editingCategory ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
        size="md"
      >
        <CategoryForm
          initialData={editingCategory}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingCategory(null);
          }}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Xác nhận xóa danh mục"
        size="sm"
      >
        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-800 font-medium">
              ⚠️ Bạn có chắc chắn muốn xóa danh mục này?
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
              Xóa danh mục
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
