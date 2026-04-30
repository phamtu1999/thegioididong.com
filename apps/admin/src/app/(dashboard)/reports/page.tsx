"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Download, TrendingUp, DollarSign, ShoppingCart, Users } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Báo cáo</h1>
          <p className="text-sm text-gray-500 mt-1">Phân tích và thống kê kinh doanh</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Xuất báo cáo
        </Button>
      </div>

      {/* Revenue chart */}
      <Card>
        <CardHeader>
          <CardTitle>Doanh thu theo tháng</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Biểu đồ doanh thu (Recharts)</p>
          </div>
        </CardContent>
      </Card>

      {/* Stats grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top sản phẩm bán chạy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500">#{i}</span>
                    <div>
                      <p className="text-sm font-medium text-gray-900">iPhone 15 Pro Max</p>
                      <p className="text-xs text-gray-500">Đã bán: 125 sản phẩm</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {(32990000 * (6 - i)).toLocaleString("vi-VN")} ₫
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Khách hàng VIP</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-700">KH</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Nguyễn Văn A</p>
                      <p className="text-xs text-gray-500">{15 - i} đơn hàng</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {(125000000 / i).toLocaleString("vi-VN")} ₫
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
