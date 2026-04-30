"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { Search, Filter, Download, Eye, Mail, Phone } from "lucide-react";

// Mock data
const customers = [
  {
    id: "1",
    fullName: "Nguyễn Văn A",
    email: "nguyenvana@email.com",
    phone: "0901234567",
    tier: "S-VIP",
    totalSpent: 125000000,
    totalOrders: 15,
    lastOrderDate: "2024-04-30",
    createdAt: "2023-01-15",
    status: "active",
  },
  {
    id: "2",
    fullName: "Trần Thị B",
    email: "tranthib@email.com",
    phone: "0912345678",
    tier: "S-MEM",
    totalSpent: 45000000,
    totalOrders: 8,
    lastOrderDate: "2024-04-28",
    createdAt: "2023-03-20",
    status: "active",
  },
  {
    id: "3",
    fullName: "Lê Văn C",
    email: "levanc@email.com",
    phone: "0923456789",
    tier: "S-VIP",
    totalSpent: 89000000,
    totalOrders: 12,
    lastOrderDate: "2024-04-25",
    createdAt: "2022-11-10",
    status: "active",
  },
  {
    id: "4",
    fullName: "Phạm Thị D",
    email: "phamthid@email.com",
    phone: "0934567890",
    tier: "MEMBER",
    totalSpent: 12000000,
    totalOrders: 3,
    lastOrderDate: "2024-04-20",
    createdAt: "2024-01-05",
    status: "active",
  },
  {
    id: "5",
    fullName: "Hoàng Văn E",
    email: "hoangvane@email.com",
    phone: "0945678901",
    tier: "S-MEM",
    totalSpent: 32000000,
    totalOrders: 5,
    lastOrderDate: "2024-03-15",
    createdAt: "2023-08-22",
    status: "inactive",
  },
];

const tierConfig = {
  "S-VIP": { label: "S-VIP", variant: "danger" as const, discount: "10%" },
  "S-MEM": { label: "S-Mem", variant: "warning" as const, discount: "5%" },
  MEMBER: { label: "Member", variant: "default" as const, discount: "0%" },
};

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("ALL");

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery);

    const matchesTier = tierFilter === "ALL" || customer.tier === tierFilter;

    return matchesSearch && matchesTier;
  });

  const stats = {
    total: customers.length,
    active: customers.filter((c) => c.status === "active").length,
    sVip: customers.filter((c) => c.tier === "S-VIP").length,
    sMem: customers.filter((c) => c.tier === "S-MEM").length,
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Khách hàng</h1>
          <p className="text-sm text-gray-500 mt-1">Quản lý thông tin khách hàng và thành viên</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Xuất Excel
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Tổng khách hàng</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Đang hoạt động</p>
            <p className="text-2xl font-bold text-success-600 mt-1">{stats.active}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">S-VIP</p>
            <p className="text-2xl font-bold text-danger-600 mt-1">{stats.sVip}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">S-Mem</p>
            <p className="text-2xl font-bold text-warning-600 mt-1">{stats.sMem}</p>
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
                  placeholder="Tìm theo tên, email, số điện thoại..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                className="h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-600"
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
              >
                <option value="ALL">Tất cả hạng</option>
                <option value="S-VIP">S-VIP</option>
                <option value="S-MEM">S-Mem</option>
                <option value="MEMBER">Member</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Lọc
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customers table */}
      <Card>
        <CardHeader>
          <CardTitle>Danh sách khách hàng ({filteredCustomers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-3 text-center text-sm font-medium text-gray-600 w-16">STT</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Khách hàng</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Liên hệ</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Hạng thành viên</th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">Tổng chi tiêu</th>
                  <th className="pb-3 text-center text-sm font-medium text-gray-600">Đơn hàng</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Đơn gần nhất</th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">Ngày tham gia</th>
                  <th className="pb-3 text-right text-sm font-medium text-gray-600">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCustomers.map((customer, index) => (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="py-4 text-center text-sm text-gray-600">
                      {index + 1}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-700">
                            {customer.fullName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{customer.fullName}</p>
                          <p className="text-xs text-gray-500">ID: {customer.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="h-3 w-3" />
                          {customer.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="h-3 w-3" />
                          {customer.phone}
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <Badge variant={tierConfig[customer.tier as keyof typeof tierConfig].variant}>
                          {tierConfig[customer.tier as keyof typeof tierConfig].label}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">
                          Giảm {tierConfig[customer.tier as keyof typeof tierConfig].discount}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 text-right text-sm font-medium text-gray-900">
                      {customer.totalSpent.toLocaleString("vi-VN")} ₫
                    </td>
                    <td className="py-4 text-center text-sm text-gray-600">{customer.totalOrders}</td>
                    <td className="py-4 text-sm text-gray-600">
                      {new Date(customer.lastOrderDate).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {new Date(customer.createdAt).toLocaleDateString("vi-VN")}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="rounded-lg p-2 hover:bg-gray-100" title="Xem chi tiết">
                          <Eye className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredCustomers.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">Không tìm thấy khách hàng nào</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
