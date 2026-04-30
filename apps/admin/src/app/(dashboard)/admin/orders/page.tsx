"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Search, Filter, Download, Eye, Truck } from "lucide-react";

// Mock data
const orders = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    customer: {
      name: "Nguyễn Văn A",
      email: "nguyenvana@email.com",
      phone: "0901234567",
    },
    items: 2,
    totalAmount: 65980000,
    status: "PENDING",
    paymentMethod: "COD",
    shippingAddress: "123 Nguyễn Huệ, Q1, TP.HCM",
    createdAt: "2024-04-30T10:30:00",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    customer: {
      name: "Trần Thị B",
      email: "tranthib@email.com",
      phone: "0912345678",
    },
    items: 1,
    totalAmount: 22990000,
    status: "CONFIRMED",
    paymentMethod: "BANK_TRANSFER",
    shippingAddress: "456 Lê Lợi, Q3, TP.HCM",
    createdAt: "2024-04-30T09:15:00",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    customer: {
      name: "Lê Văn C",
      email: "levanc@email.com",
      phone: "0923456789",
    },
    items: 3,
    totalAmount: 89970000,
    status: "SHIPPED",
    paymentMethod: "CREDIT_CARD",
    shippingAddress: "789 Trần Hưng Đạo, Q5, TP.HCM",
    createdAt: "2024-04-29T14:20:00",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    customer: {
      name: "Phạm Thị D",
      email: "phamthid@email.com",
      phone: "0934567890",
    },
    items: 1,
    totalAmount: 32990000,
    status: "DELIVERED",
    paymentMethod: "COD",
    shippingAddress: "321 Võ Văn Tần, Q3, TP.HCM",
    createdAt: "2024-04-28T11:45:00",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-005",
    customer: {
      name: "Hoàng Văn E",
      email: "hoangvane@email.com",
      phone: "0945678901",
    },
    items: 2,
    totalAmount: 45980000,
    status: "CANCELLED",
    paymentMethod: "BANK_TRANSFER",
    shippingAddress: "654 Hai Bà Trưng, Q1, TP.HCM",
    createdAt: "2024-04-27T16:30:00",
  },
];

const statusConfig = {
  PENDING: { label: "Chờ xử lý", variant: "warning" as const },
  CONFIRMED: { label: "Đã xác nhận", variant: "info" as const },
  SHIPPED: { label: "Đang giao", variant: "info" as const },
  DELIVERED: { label: "Đã giao", variant: "success" as const },
  CANCELLED: { label: "Đã hủy", variant: "danger" as const },
};

const paymentMethodLabels = {
  COD: "Thanh toán khi nhận hàng",
  BANK_TRANSFER: "Chuyển khoản",
  CREDIT_CARD: "Thẻ tín dụng",
  MOMO: "Ví MoMo",
  ZALOPAY: "ZaloPay",
};

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "PENDING").length,
    confirmed: orders.filter((o) => o.status === "CONFIRMED").length,
    shipped: orders.filter((o) => o.status === "SHIPPED").length,
    delivered: orders.filter((o) => o.status === "DELIVERED").length,
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Đơn hàng</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý đơn hàng và theo dõi giao hàng</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Xuất Excel
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Tổng đơn</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Chờ xử lý</p>
            <p className="text-2xl font-bold text-warning-600 mt-1">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đã xác nhận</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">{stats.confirmed}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đang giao</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">{stats.shipped}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đã giao</p>
            <p className="text-2xl font-bold text-success-600 mt-1">{stats.delivered}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Tìm theo mã đơn, tên khách hàng..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">Tất cả trạng thái</option>
                <option value="PENDING">Chờ xử lý</option>
                <option value="CONFIRMED">Đã xác nhận</option>
                <option value="SHIPPED">Đang giao</option>
                <option value="DELIVERED">Đã giao</option>
                <option value="CANCELLED">Đã hủy</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Lọc
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách đơn hàng ({filteredOrders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-3 text-center text-sm font-medium text-gray-600 w-16">STT</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Mã đơn</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Khách hàng</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Sản phẩm</th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">Tổng tiền</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Thanh toán</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Trạng thái</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Ngày đặt</th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order, index) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="py-4 text-center text-sm text-gray-600">
                      {index + 1}
                    </td>
                    <td className="py-4">
                      <p className="text-sm font-medium text-gray-900">{order.orderNumber}</p>
                    </td>
                    <td className="py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{order.customer.name}</p>
                        <p className="text-xs text-gray-500">{order.customer.phone}</p>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-gray-600">{order.items} sản phẩm</td>
                    <td className="py-4 text-right text-sm font-medium text-gray-900">
                      {order.totalAmount.toLocaleString("vi-VN")} ₫
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {paymentMethodLabels[order.paymentMethod as keyof typeof paymentMethodLabels]}
                    </td>
                    <td className="py-4">
                      <Badge variant={statusConfig[order.status as keyof typeof statusConfig].variant}>
                        {statusConfig[order.status as keyof typeof statusConfig].label}
                      </Badge>
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="rounded-lg p-2 hover:bg-gray-100" title="Xem chi tiết">
                          <Eye className="h-4 w-4 text-gray-600" />
                        </button>
                        {order.status === "CONFIRMED" && (
                          <button className="rounded-lg p-2 hover:bg-gray-100" title="Giao hàng">
                            <Truck className="h-4 w-4 text-primary-600" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">Không tìm thấy đơn hàng nào</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
