"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, MapPin, Phone, Mail, Edit, Eye } from "lucide-react";

const stores = [
  {
    id: "1",
    name: "Cửa hàng Quận 1",
    address: "123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM",
    city: "TP.HCM",
    phone: "028 1234 5678",
    email: "q1@thegioididong.com",
    manager: "Nguyễn Văn A",
    totalProducts: 245,
    totalStock: 1250,
    isActive: true,
  },
  {
    id: "2",
    name: "Cửa hàng Quận 3",
    address: "456 Lê Văn Sỹ, Phường 14, Quận 3, TP.HCM",
    city: "TP.HCM",
    phone: "028 2345 6789",
    email: "q3@thegioididong.com",
    manager: "Trần Thị B",
    totalProducts: 198,
    totalStock: 980,
    isActive: true,
  },
  {
    id: "3",
    name: "Cửa hàng Quận 5",
    address: "789 Trần Hưng Đạo, Phường 2, Quận 5, TP.HCM",
    city: "TP.HCM",
    phone: "028 3456 7890",
    email: "q5@thegioididong.com",
    manager: "Lê Văn C",
    totalProducts: 167,
    totalStock: 750,
    isActive: true,
  },
];

export default function StoresPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cửa hàng</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý hệ thống cửa hàng</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Thêm cửa hàng
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Tổng cửa hàng</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stores.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đang hoạt động</p>
            <p className="text-2xl font-bold text-success-600 mt-1">
              {stores.filter((s) => s.isActive).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Tổng tồn kho</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">
              {stores.reduce((sum, s) => sum + s.totalStock, 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Stores grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <Card key={store.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{store.name}</CardTitle>
                <Badge variant={store.isActive ? "success" : "default"}>
                  {store.isActive ? "Hoạt động" : "Ngừng"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>{store.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{store.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span>{store.email}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Sản phẩm</p>
                    <p className="text-lg font-semibold text-gray-900">{store.totalProducts}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Tồn kho</p>
                    <p className="text-lg font-semibold text-gray-900">{store.totalStock}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  Xem
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="h-4 w-4 mr-2" />
                  Sửa
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
