"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Search, Filter, Download, Eye, Mail, Phone, Users } from "lucide-react";

import { useCustomers } from "@/hooks/useCustomers";
import { formatCurrency } from "@/lib/formatters";

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("ALL");

  const { customers, isLoading, updateStatus } = useCustomers({
    search: searchQuery || undefined,
  });

  const filteredCustomers = customers.filter((customer: any) => {
    const matchesTier = tierFilter === "ALL" || customer.tier === tierFilter;
    return matchesTier;
  });

  const stats = {
    total: customers.length,
    active: customers.filter((c: any) => c.status === "active" || c.status === "ACTIVE").length,
    sVip: customers.filter((c: any) => c.tier === "S-VIP").length,
    sMem: customers.filter((c: any) => c.tier === "S-MEM").length,
  };

  const tierConfig = {
    "S-VIP": { label: "S-VIP", variant: "danger" as const, discount: "10%" },
    "S-MEM": { label: "S-Mem", variant: "warning" as const, discount: "5%" },
    MEMBER: { label: "Member", variant: "default" as const, discount: "0%" },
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Khách hàng</h1>
            <p className="text-sm text-gray-500">
              Quản lý <span className="font-semibold text-gray-900">{customers.length}</span> khách hàng và thành viên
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Tổng khách hàng</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center shadow-sm">
              <Users className="h-7 w-7 text-gray-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đang hoạt động</p>
              <p className="text-3xl font-bold text-success-600">{stats.active}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-success-50 to-success-100 flex items-center justify-center shadow-sm">
              <Users className="h-7 w-7 text-success-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">S-VIP</p>
              <p className="text-3xl font-bold text-danger-600">{stats.sVip}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-danger-50 to-danger-100 flex items-center justify-center shadow-sm">
              <Users className="h-7 w-7 text-danger-600" strokeWidth={2} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">S-Mem</p>
              <p className="text-3xl font-bold text-warning-600">{stats.sMem}</p>
            </div>
            <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-warning-50 to-warning-100 flex items-center justify-center shadow-sm">
              <Users className="h-7 w-7 text-warning-600" strokeWidth={2} />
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
                placeholder="Tìm theo tên, email, số điện thoại..."
                className="pl-10 border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <select
            className="h-10 rounded-lg border border-gray-300 px-4 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
          >
            <option value="ALL">Tất cả hạng</option>
            <option value="S-VIP">S-VIP</option>
            <option value="S-MEM">S-Mem</option>
            <option value="MEMBER">Member</option>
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
              Khách hàng
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Liên hệ
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Hạng thành viên
            </div>
            <div className="col-span-2 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Tổng chi tiêu
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-center">
              Đơn hàng
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Đơn gần nhất
            </div>
            <div className="col-span-1 text-xs font-bold text-gray-600 uppercase tracking-wider text-right">
              Thao tác
            </div>
          </div>
        </div>

        {/* Table body */}
        <div className="divide-y divide-gray-100">
          {filteredCustomers.length === 0 ? (
            <div className="py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Users className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-900 font-semibold mb-1">Không tìm thấy khách hàng nào</p>
              <p className="text-sm text-gray-500">Thử thay đổi bộ lọc hoặc tìm kiếm</p>
            </div>
          ) : (
            filteredCustomers.map((customer, index) => (
              <div key={customer.id} className="px-6 py-4 hover:bg-gray-50 transition-all duration-200 group">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-1 text-center text-sm text-gray-600">
                    {index + 1}
                  </div>
                  <div className="col-span-2">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all flex-shrink-0">
                        <span className="text-base font-bold text-primary-700">
                          {customer.fullName.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
                          {customer.fullName}
                        </p>
                        <p className="text-xs text-gray-500 font-mono">ID: {customer.id.substring(0, 8)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Mail className="h-3 w-3 flex-shrink-0" />
                        <span className="line-clamp-1">{customer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Phone className="h-3 w-3 flex-shrink-0" />
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div>
                      <Badge variant={tierConfig[customer.tier as keyof typeof tierConfig].variant} className="font-semibold px-3 py-1.5">
                        {tierConfig[customer.tier as keyof typeof tierConfig].label}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">
                        Giảm {tierConfig[customer.tier as keyof typeof tierConfig].discount}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-2 text-right">
                    <p className="text-base font-bold text-red-600">
                      {formatCurrency(customer.totalSpent)}
                    </p>
                  </div>
                  <div className="col-span-1 text-center">
                    <p className="text-sm font-semibold text-gray-900">{customer.totalOrders || 0}</p>
                  </div>
                  <div className="col-span-1">
                    <p className="text-xs text-gray-600">
                      {customer.lastOrderDate ? new Date(customer.lastOrderDate).toLocaleDateString("vi-VN") : "Chưa có"}
                    </p>
                  </div>
                  <div className="col-span-1">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        className="rounded-lg p-2 hover:bg-blue-50 hover:text-blue-600 transition-all text-gray-400 hover:scale-110 active:scale-95"
                        title="Xem chi tiết"
                      >
                        <Eye className="h-4 w-4" strokeWidth={2.5} />
                      </button>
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
