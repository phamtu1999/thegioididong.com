"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { CategoryForm } from "@/components/forms/CategoryForm";
import { Plus, Search, Edit, Trash2, Eye, FolderTree } from "lucide-react";

// Mock data
const categories = [
  {
    id: "1",
    name: "Điện thoại",
    slug: "dien-thoai",
    description: "Điện thoại di động các loại",
    parentId: null,
    productCount: 245,
    status: "active",
    order: 1,
  },
  {
    id: "2",
    name: "iPhone",
    slug: "iphone",
    description: "Điện thoại iPhone",
    parentId: "1",
    productCount: 89,
    status: "active",
    order: 1,
  },
  {
    id: "3",
    name: "Samsung",
    slug: "samsung",
    description: "Điện thoại Samsung",
    parentId: "1",
    productCount: 76,
    status: "active",
    order: 2,
  },
  {
    id: "4",
    name: "Laptop",
    slug: "laptop",
    description: "Máy tính xách tay",
    parentId: null,
    productCount: 156,
    status: "active",
    order: 2,
  },
  {
    id: "5",
    name: "MacBook",
    slug: "macbook",
    description: "Laptop MacBook",
    parentId: "4",
    productCount: 45,
    status: "active",
    order: 1,
  },
  {
    id: "6",
    name: "Tablet",
    slug: "tablet",
    description: "Máy tính bảng",
    parentId: null,
    productCount: 89,
    status: "active",
    order: 3,
  },
  {
    id: "7",
    name: "Phụ kiện",
    slug: "phu-kien",
    description: "Phụ kiện điện thoại, laptop",
    parentId: null,
    productCount: 432,
    status: "active",
    order: 4,
  },
];

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);

  const handleAddCategory = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const handleEditCategory = (category: any) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSubmit = (data: any) => {
    console.log("Submit:", data);
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const handleDelete = (categoryId: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
      console.log("Delete:", categoryId);
    }
  };

  // Lọc categories theo search
  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Tạo cấu trúc cây
  const getCategoryTree = () => {
    const parentCategories = filteredCategories.filter((cat) => !cat.parentId);
    return parentCategories.map((parent) => ({
      ...parent,
      children: filteredCategories.filter((cat) => cat.parentId === parent.id),
    }));
  };

  const categoryTree = getCategoryTree();

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Danh mục</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý danh mục sản phẩm
          </p>
        </div>
        <Button onClick={handleAddCategory}>
          <Plus className="h-4 w-4 mr-2" />
          Thêm danh mục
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
                  placeholder="Tìm kiếm danh mục..."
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

      {/* Categories table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách danh mục ({categories.length})</CardTitle>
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
                    Danh mục
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Slug
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Mô tả
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">
                    Số sản phẩm
                  </th>
                  <th className="pb-3 text-center text-sm font-medium text-gray-600">
                    Thứ tự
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
                {categoryTree.map((parent, parentIndex) => (
                  <React.Fragment key={parent.id}>
                    {/* Parent category */}
                    <tr className="hover:bg-gray-50">
                      <td className="py-4 text-center text-sm font-semibold text-gray-900">
                        {parentIndex + 1}
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center">
                            <FolderTree className="h-5 w-5 text-primary-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {parent.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-gray-600">
                        {parent.slug}
                      </td>
                      <td className="py-4 text-sm text-gray-600">
                        {parent.description}
                      </td>
                      <td className="py-4 text-right text-sm font-medium text-gray-900">
                        {parent.productCount}
                      </td>
                      <td className="py-4 text-center text-sm text-gray-600">
                        {parent.order}
                      </td>
                      <td className="py-4">
                        <Badge
                          variant={
                            parent.status === "active" ? "success" : "default"
                          }
                        >
                          {parent.status === "active"
                            ? "Hoạt động"
                            : "Ngừng hoạt động"}
                        </Badge>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button className="rounded-lg p-2 hover:bg-gray-100" title="Xem">
                            <Eye className="h-4 w-4 text-gray-600" />
                          </button>
                          <button 
                            className="rounded-lg p-2 hover:bg-gray-100"
                            onClick={() => handleEditCategory(parent)}
                            title="Sửa"
                          >
                            <Edit className="h-4 w-4 text-gray-600" />
                          </button>
                          <button 
                            className="rounded-lg p-2 hover:bg-gray-100"
                            onClick={() => handleDelete(parent.id)}
                            title="Xóa"
                          >
                            <Trash2 className="h-4 w-4 text-danger-600" />
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Child categories */}
                    {parent.children.map((child, childIndex) => (
                      <tr
                        key={child.id}
                        className="hover:bg-gray-50 bg-gray-25"
                      >
                        <td className="py-4 text-center text-sm text-gray-500">
                          {parentIndex + 1}.{childIndex + 1}
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-3 pl-8">
                            <div className="h-8 w-8 rounded-lg bg-gray-100 flex items-center justify-center">
                              <FolderTree className="h-4 w-4 text-gray-500" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-700">
                                {child.name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 text-sm text-gray-600">
                          {child.slug}
                        </td>
                        <td className="py-4 text-sm text-gray-600">
                          {child.description}
                        </td>
                        <td className="py-4 text-right text-sm font-medium text-gray-900">
                          {child.productCount}
                        </td>
                        <td className="py-4 text-center text-sm text-gray-600">
                          {child.order}
                        </td>
                        <td className="py-4">
                          <Badge
                            variant={
                              child.status === "active" ? "success" : "default"
                            }
                          >
                            {child.status === "active"
                              ? "Hoạt động"
                              : "Ngừng hoạt động"}
                          </Badge>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button className="rounded-lg p-2 hover:bg-gray-100" title="Xem">
                              <Eye className="h-4 w-4 text-gray-600" />
                            </button>
                            <button 
                              className="rounded-lg p-2 hover:bg-gray-100"
                              onClick={() => handleEditCategory(child)}
                              title="Sửa"
                            >
                              <Edit className="h-4 w-4 text-gray-600" />
                            </button>
                            <button 
                              className="rounded-lg p-2 hover:bg-gray-100"
                              onClick={() => handleDelete(child.id)}
                              title="Xóa"
                            >
                              <Trash2 className="h-4 w-4 text-danger-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal thêm/sửa danh mục */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCategory(null);
        }}
        title={editingCategory ? "Sửa danh mục" : "Thêm danh mục mới"}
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
    </div>
  );
}
