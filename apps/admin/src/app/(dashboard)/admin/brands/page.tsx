"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { BrandForm } from "@/components/forms/BrandForm";
import { Plus, Search, Edit, Trash2, Eye, Award } from "lucide-react";

// Mock data
const brands = [
  {
    id: "1",
    name: "Apple",
    slug: "apple",
    description: "Thiết kế từ California",
    logo: "/logos/apple.png",
    website: "https://www.apple.com",
    country: "USA",
    productCount: 156,
    status: "active",
    featured: true,
  },
  {
    id: "2",
    name: "Samsung",
    slug: "samsung",
    description: "Công nghệ hàng đầu Hàn Quốc",
    logo: "/logos/samsung.png",
    website: "https://www.samsung.com",
    country: "South Korea",
    productCount: 234,
    status: "active",
    featured: true,
  },
  {
    id: "3",
    name: "Xiaomi",
    slug: "xiaomi",
    description: "Công nghệ cho mọi người",
    logo: "/logos/xiaomi.png",
    website: "https://www.mi.com",
    country: "China",
    productCount: 189,
    status: "active",
    featured: true,
  },
  {
    id: "4",
    name: "OPPO",
    slug: "oppo",
    description: "Camera Phone",
    logo: "/logos/oppo.png",
    website: "https://www.oppo.com",
    country: "China",
    productCount: 145,
    status: "active",
    featured: false,
  },
  {
    id: "5",
    name: "Vivo",
    slug: "vivo",
    description: "Smartphone chất lượng cao",
    logo: "/logos/vivo.png",
    website: "https://www.vivo.com",
    country: "China",
    productCount: 98,
    status: "active",
    featured: false,
  },
  {
    id: "6",
    name: "Realme",
    slug: "realme",
    description: "Dare to Leap",
    logo: "/logos/realme.png",
    website: "https://www.realme.com",
    country: "China",
    productCount: 76,
    status: "active",
    featured: false,
  },
  {
    id: "7",
    name: "Nokia",
    slug: "nokia",
    description: "Connecting People",
    logo: "/logos/nokia.png",
    website: "https://www.nokia.com",
    country: "Finland",
    productCount: 34,
    status: "active",
    featured: false,
  },
  {
    id: "8",
    name: "Asus",
    slug: "asus",
    description: "In Search of Incredible",
    logo: "/logos/asus.png",
    website: "https://www.asus.com",
    country: "Taiwan",
    productCount: 112,
    status: "active",
    featured: true,
  },
  {
    id: "9",
    name: "Dell",
    slug: "dell",
    description: "Technology Solutions",
    logo: "/logos/dell.png",
    website: "https://www.dell.com",
    country: "USA",
    productCount: 89,
    status: "active",
    featured: false,
  },
  {
    id: "10",
    name: "HP",
    slug: "hp",
    description: "Keep Reinventing",
    logo: "/logos/hp.png",
    website: "https://www.hp.com",
    country: "USA",
    productCount: 67,
    status: "active",
    featured: false,
  },
];

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [filterFeatured, setFilterFeatured] = useState<"all" | "featured" | "normal">("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<any>(null);

  const handleAddBrand = () => {
    setEditingBrand(null);
    setIsModalOpen(true);
  };

  const handleEditBrand = (brand: any) => {
    setEditingBrand(brand);
    setIsModalOpen(true);
  };

  const handleSubmit = (data: any) => {
    console.log("Submit:", data);
    setIsModalOpen(false);
    setEditingBrand(null);
  };

  const handleDelete = (brandId: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa thương hiệu này?")) {
      console.log("Delete:", brandId);
    }
  };

  // Lọc brands
  const filteredBrands = brands.filter((brand) => {
    const matchSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === "all" || brand.status === filterStatus;
    const matchFeatured = 
      filterFeatured === "all" || 
      (filterFeatured === "featured" && brand.featured) ||
      (filterFeatured === "normal" && !brand.featured);
    
    return matchSearch && matchStatus && matchFeatured;
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Thương hiệu</h1>
          <p className="text-sm text-gray-500 mt-1">
            Quản lý thương hiệu sản phẩm
          </p>
        </div>
        <Button onClick={handleAddBrand}>
          <Plus className="h-4 w-4 mr-2" />
          Thêm thương hiệu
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
                  placeholder="Tìm kiếm thương hiệu..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <select
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Ngừng hoạt động</option>
            </select>
            <select
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
              value={filterFeatured}
              onChange={(e) => setFilterFeatured(e.target.value as any)}
            >
              <option value="all">Tất cả</option>
              <option value="featured">Nổi bật</option>
              <option value="normal">Thường</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tổng thương hiệu</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {brands.length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary-50 flex items-center justify-center">
                <Award className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Thương hiệu nổi bật</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {brands.filter((b) => b.featured).length}
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-warning-50 flex items-center justify-center">
                <Award className="h-6 w-6 text-warning-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tổng sản phẩm</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {brands.reduce((sum, b) => sum + b.productCount, 0)}
                </p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-success-50 flex items-center justify-center">
                <Award className="h-6 w-6 text-success-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Brands table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách thương hiệu ({filteredBrands.length})</CardTitle>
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
                    Thương hiệu
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Slug
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Quốc gia
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Website
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">
                    Số sản phẩm
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Nổi bật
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
                {filteredBrands.map((brand, index) => (
                  <tr key={brand.id} className="hover:bg-gray-50">
                    <td className="py-4 text-center text-sm text-gray-600">
                      {index + 1}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Award className="h-6 w-6 text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {brand.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {brand.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {brand.slug}
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {brand.country}
                    </td>
                    <td className="py-4 text-sm text-primary-600 hover:underline">
                      <a href={brand.website} target="_blank" rel="noopener noreferrer">
                        {brand.website.replace("https://", "")}
                      </a>
                    </td>
                    <td className="py-4 text-right text-sm font-medium text-gray-900">
                      {brand.productCount}
                    </td>
                    <td className="py-4">
                      {brand.featured ? (
                        <Badge variant="warning">Nổi bật</Badge>
                      ) : (
                        <span className="text-sm text-gray-500">-</span>
                      )}
                    </td>
                    <td className="py-4">
                      <Badge
                        variant={
                          brand.status === "active" ? "success" : "default"
                        }
                      >
                        {brand.status === "active"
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
                          onClick={() => handleEditBrand(brand)}
                          title="Sửa"
                        >
                          <Edit className="h-4 w-4 text-gray-600" />
                        </button>
                        <button 
                          className="rounded-lg p-2 hover:bg-gray-100"
                          onClick={() => handleDelete(brand.id)}
                          title="Xóa"
                        >
                          <Trash2 className="h-4 w-4 text-danger-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal thêm/sửa thương hiệu */}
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
    </div>
  );
}
