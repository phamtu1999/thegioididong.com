"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Search, Filter, Download, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";

// Mock data
const inventory = [
  {
    id: "1",
    productName: "iPhone 15 Pro Max",
    sku: "IP15PM-TIT-256",
    category: "Điện thoại",
    totalStock: 45,
    stores: [
      { name: "Cửa hàng Q1", stock: 15 },
      { name: "Cửa hàng Q3", stock: 20 },
      { name: "Cửa hàng Q5", stock: 10 },
    ],
    minStock: 20,
    status: "in_stock",
  },
  {
    id: "2",
    productName: "Samsung Galaxy S24 Ultra",
    sku: "SGS24U-BLK-512",
    category: "Điện thoại",
    totalStock: 8,
    stores: [
      { name: "Cửa hàng Q1", stock: 3 },
      { name: "Cửa hàng Q3", stock: 5 },
    ],
    minStock: 15,
    status: "low_stock",
  },
  {
    id: "3",
    productName: "MacBook Pro 14 M3",
    sku: "MBP14-M3-512",
    category: "Laptop",
    totalStock: 0,
    stores: [],
    minStock: 10,
    status: "out_of_stock",
  },
  {
    id: "4",
    productName: "iPad Pro 11 M4",
    sku: "IPADP11-M4-256",
    category: "Tablet",
    totalStock: 32,
    stores: [
      { name: "Cửa hàng Q1", stock: 12 },
      { name: "Cửa hàng Q3", stock: 10 },
      { name: "Cửa hàng Q5", stock: 10 },
    ],
    minStock: 15,
    status: "in_stock",
  },
];

const statusConfig = {
  in_stock: { label: "Còn hàng", variant: "success" as const },
  low_stock: { label: "Sắp hết", variant: "warning" as const },
  out_of_stock: { label: "Hết hàng", variant: "danger" as const },
};

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInventory = inventory.filter((item) =>
    item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: inventory.reduce((sum, item) => sum + item.totalStock, 0),
    lowStock: inventory.filter((i) => i.status === "low_stock").length,
    outOfStock: inventory.filter((i) => i.status === "out_of_stock").length,
    products: inventory.length,
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kho hàng</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý tồn kho và phân bổ hàng hóa</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Xuất báo cáo
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Tổng tồn kho</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Sản phẩm</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">{stats.products}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Sắp hết hàng</p>
            <p className="text-2xl font-bold text-warning-600 mt-1">{stats.lowStock}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Hết hàng</p>
            <p className="text-2xl font-bold text-danger-600 mt-1">{stats.outOfStock}</p>
          </CardContent>
        </Card>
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
                  placeholder="Tìm sản phẩm, SKU..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Lọc
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Inventory table */}
      <Card>
        <CardHeader>
          <CardTitle>Tồn kho ({filteredInventory.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-3 text-center text-sm font-medium text-gray-600 w-16">STT</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Sản phẩm</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">SKU</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Danh mục</th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">Tổng tồn</th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">Tồn tối thiểu</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Phân bổ</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredInventory.map((item, index) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="py-4 text-center text-sm text-gray-600">
                      {index + 1}
                    </td>
                    <td className="py-4 text-sm font-medium text-gray-900">{item.productName}</td>
                    <td className="py-4 text-sm text-gray-600">{item.sku}</td>
                    <td className="py-4 text-sm text-gray-600">{item.category}</td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className="text-sm font-medium text-gray-900">{item.totalStock}</span>
                        {item.totalStock > item.minStock ? (
                          <TrendingUp className="h-4 w-4 text-success-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-danger-600" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 text-right text-sm text-gray-600">{item.minStock}</td>
                    <td className="py-4">
                      <div className="space-y-1">
                        {item.stores.map((store, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs text-gray-600">
                            <span>{store.name}:</span>
                            <span className="font-medium">{store.stock}</span>
                          </div>
                        ))}
                        {item.stores.length === 0 && (
                          <span className="text-xs text-gray-400">Chưa phân bổ</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <Badge variant={statusConfig[item.status as keyof typeof statusConfig].variant}>
                          {statusConfig[item.status as keyof typeof statusConfig].label}
                        </Badge>
                        {item.status === "low_stock" && (
                          <AlertTriangle className="h-4 w-4 text-warning-600" />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
