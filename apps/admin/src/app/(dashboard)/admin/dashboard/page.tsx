"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Package, Users } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { adminApi } from "@/lib/api/admin";

export default function DashboardPage() {
  const { data: statsResponse, isLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => adminApi.getStats(),
  });

  const statsData = statsResponse?.data;

  const stats = [
    {
      title: "Tổng doanh thu",
      value: new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
      }).format(statsData?.totalRevenue || 0),
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
    },
    {
      title: "Đơn hàng",
      value: statsData?.totalOrders?.toString() || "0",
      change: "+8.2%",
      trend: "up" as const,
      icon: ShoppingCart,
    },
    {
      title: "Sản phẩm",
      value: statsData?.totalProducts?.toString() || "0",
      change: "+4.3%",
      trend: "up" as const,
      icon: Package,
    },
    {
      title: "Khách hàng",
      value: statsData?.totalCustomers?.toString() || "0",
      change: "-2.1%",
      trend: "down" as const,
      icon: Users,
    },
  ];

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "Nguyễn Văn A",
      product: "iPhone 15 Pro Max",
      amount: "32,990,000 ₫",
      status: "Đang xử lý",
      date: "10/04/2024",
    },
    {
      id: "ORD-002",
      customer: "Trần Thị B",
      product: "Samsung Galaxy S24",
      amount: "22,990,000 ₫",
      status: "Hoàn thành",
      date: "10/04/2024",
    },
    {
      id: "ORD-003",
      customer: "Lê Văn C",
      product: "MacBook Pro 14",
      amount: "52,990,000 ₫",
      status: "Đang giao",
      date: "09/04/2024",
    },
  ];

  if (isLoading) {
    return <div className="p-8 text-center">Đang tải dữ liệu...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Tổng quan hoạt động kinh doanh
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 mt-2">
                      {stat.value}
                    </p>
                    <div className="flex items-center gap-1 mt-2">
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-success-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-danger-600" />
                      )}
                      <span
                        className={cn(
                          "text-sm font-medium",
                          stat.trend === "up"
                            ? "text-success-600"
                            : "text-danger-600"
                        )}
                      >
                        {stat.change}
                      </span>
                      <span className="text-sm text-gray-500">vs tháng trước</span>
                    </div>
                  </div>
                  <div className="rounded-full bg-primary-50 p-3">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent orders */}
      <Card>
        <CardHeader>
          <CardTitle>Đơn hàng gần đây</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Mã đơn
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Khách hàng
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Sản phẩm
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Số tiền
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Trạng thái
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-gray-600">
                    Ngày
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="py-4 text-sm font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {order.customer}
                    </td>
                    <td className="py-4 text-sm text-gray-600">
                      {order.product}
                    </td>
                    <td className="py-4 text-sm font-medium text-gray-900">
                      {order.amount}
                    </td>
                    <td className="py-4">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                          order.status === "Hoàn thành" &&
                            "bg-success-50 text-success-700",
                          order.status === "Đang xử lý" &&
                            "bg-warning-50 text-warning-700",
                          order.status === "Đang giao" &&
                            "bg-primary-50 text-primary-700"
                        )}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-600">{order.date}</td>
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
