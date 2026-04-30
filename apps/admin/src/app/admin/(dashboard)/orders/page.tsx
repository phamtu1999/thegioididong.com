"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Search, Filter, Download, Eye, Truck, Package } from "lucide-react";

import { useOrders } from "@/hooks/useOrders";
import { formatCurrency } from "@/lib/formatters";

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const { orders, isLoading, updateStatus, cancelOrder } = useOrders({
    status: statusFilter === "ALL" ? undefined : statusFilter,
  });

  const filteredOrders = orders.filter((order: any) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.customer?.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (order.customer?.email || "").toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter((o: any) => o.status === "PENDING").length,
    confirmed: orders.filter((o: any) => o.status === "CONFIRMED").length,
    shipped: orders.filter((o: any) => o.status === "SHIPPED").length,
    delivered: orders.filter((o: any) => o.status === "DELIVERED").length,
  };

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

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-24 bg-white rounded-xl shadow-soft" />
        <div className="h-32 bg-white rounded-xl shadow-soft" />
        <div className="h-20 bg-white rounded-xl shadow-soft" />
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Đơn hàng</h1>
            <p className="text-sm text-gray-500">
              Quản lý <span className="font-semibold text-gray-900">{orders.length}</span> đơn hàng và theo dõi giao hàng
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
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tổng đơn</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center shadow-sm">
              <Package className="h-7 w-7 text-gray-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Chờ xử lý</p>
              <p className="text-3xl font-bold text-warning-600">{stats.pending}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-warning-50 to-warning-100 flex items-center justify-center shadow-sm">
              <Package className="h-7 w-7 text-warning-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đã xác nhận</p>
              <p className="text-3xl font-bold text-primary-600">{stats.confirmed}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center shadow-sm">
              <Package className="h-7 w-7 text-primary-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đang giao</p>
              <p className="text-3xl font-bold text-blue-600">{stats.shipped}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm">
              <Truck className="h-7 w-7 text-blue-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đã giao</p>
              <p className="text-3xl font-bold text-success-600">{stats.delivered}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-success-50 to-success-100 flex items-center justify-center shadow-sm">
              <Package className="h-7 w-7 text-success-600" strokeWidth={2} />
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
                placeholder="Tìm theo mã đơn, tên khách hàng..."
                className="pl-10 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <select
            className="h-10 rounded-lg border border-gray-300 px-4 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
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
          <Button 
            variant="outline" 
            className="gap-2 hover:bg-gray-50 transition-all"
          >
            <Filter className="h-4 w-4" />
            Lọc
          </Button>
        </div>
      </div>

      {/* Card-like table */}
      <div className="bg-white rounded-xl shadow-card border border-gray-100 overflow-hidden">
        {/* Table header */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 px-6 py-4">
          <div className="grid grid-cols-12 gap-4 items-center">
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              STT
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Mã đơn
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Khách hàng
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              Sản phẩm
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Tổng tiền
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Thanh toán
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Trạng thái
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Thao tác
            </div>
          </div>
        </div>

        {/* Table body */}
        <div className="divide-y divide-gray-100">
          {filteredOrders.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Package className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-900 font-semibold mb-1">Không tìm thấy đơn hàng nào</p>
              <p className="text-sm text-gray-500">Thử thay đổi bộ lọc hoặc tìm kiếm</p>
            </div>
          ) : (
            filteredOrders.map((order, index) => (
              <div key={order.id} className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 group">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-1 text-center text-sm text-gray-600">
                    {index + 1}
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm font-bold text-gray-900 font-mono group-hover:text-primary-600 transition-colors">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-primary-700">
                          {(order as any).customer?.fullName?.charAt(0) || "U"}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">
                          {(order as any).customer?.fullName || "Khách hàng #" + order.userId.substring(0, 5)}
                        </p>
                        <p className="text-xs text-gray-500 line-clamp-1">{(order as any).customer?.phone || "N/A"}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-1 text-center text-sm font-medium text-gray-900">
                    {(order.items?.length || 0)}
                  </div>
                  <div className="col-span-2 text-right">
                    <p className="text-base font-bold text-red-600">
                      {formatCurrency(order.totalAmount)}
                    </p>
                  </div>
                  <div className="col-span-1">
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {paymentMethodLabels[order.paymentMethod as keyof typeof paymentMethodLabels]}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <Badge variant={statusConfig[order.status as keyof typeof statusConfig].variant}>
                      {statusConfig[order.status as keyof typeof statusConfig].label}
                    </Badge>
                  </div>
                  <div className="col-span-1">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        title="Xem chi tiết"
                      >
                        <Eye className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                      {order.status === "CONFIRMED" && (
                        <button
                          className="rounded-lg p-2 hover:bg-primary-50 hover:text-primary-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                          title="Giao hàng"
                        >
                          <Truck className="h-4 w-4" strokeWidth={2.5} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
