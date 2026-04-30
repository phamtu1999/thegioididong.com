"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, Edit, Trash2, Calendar } from "lucide-react";

const promotions = [
  {
    id: "1",
    name: "Black Friday 2024",
    discountType: "PERCENT",
    discountValue: 20,
    startDate: "2024-11-24",
    endDate: "2024-11-30",
    appliedTo: "CATEGORY",
    appliedCount: 5,
    isActive: true,
  },
  {
    id: "2",
    name: "Flash Sale iPhone",
    discountType: "FIXED",
    discountValue: 2000000,
    startDate: "2024-05-01",
    endDate: "2024-05-03",
    appliedTo: "PRODUCT",
    appliedCount: 3,
    isActive: true,
  },
  {
    id: "3",
    name: "Giảm giá Laptop",
    discountType: "PERCENT",
    discountValue: 15,
    startDate: "2024-04-15",
    endDate: "2024-04-30",
    appliedTo: "CATEGORY",
    appliedCount: 2,
    isActive: false,
  },
];

export default function PromotionsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Khuyến mãi</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý chương trình khuyến mãi</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Tạo khuyến mãi
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Tổng chương trình</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{promotions.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đang hoạt động</p>
            <p className="text-2xl font-bold text-success-600 mt-1">
              {promotions.filter((p) => p.isActive).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đã kết thúc</p>
            <p className="text-2xl font-bold text-gray-600 mt-1">
              {promotions.filter((p) => !p.isActive).length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Promotions list */}
      <div className="grid gap-6 md:grid-cols-2">
        {promotions.map((promo) => (
          <Card key={promo.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{promo.name}</CardTitle>
                <Badge variant={promo.isActive ? "success" : "default"}>
                  {promo.isActive ? "Đang chạy" : "Đã kết thúc"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Giảm giá:</span>
                <span className="text-lg font-bold text-primary-600">
                  {promo.discountType === "PERCENT"
                    ? `${promo.discountValue}%`
                    : `${promo.discountValue.toLocaleString("vi-VN")} ₫`}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date(promo.startDate).toLocaleDateString("vi-VN")} -{" "}
                  {new Date(promo.endDate).toLocaleDateString("vi-VN")}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Áp dụng:</span>
                <span className="font-medium text-gray-900">
                  {promo.appliedCount} {promo.appliedTo === "PRODUCT" ? "sản phẩm" : "danh mục"}
                </span>
              </div>

              <div className="flex gap-2 pt-2 border-t border-gray-200">
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="h-4 w-4 mr-2" />
                  Sửa
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Xóa
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
