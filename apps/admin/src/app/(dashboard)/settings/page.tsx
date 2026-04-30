"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Cài đặt</h1>
        <p className="text-sm text-gray-500 mt-1">Quản lý cấu hình hệ thống</p>
      </div>

      {/* General settings */}
      <Card>
        <CardHeader>
          <CardTitle>Thông tin chung</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tên cửa hàng
            </label>
            <Input defaultValue="Thế Giới Di Động" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email liên hệ
            </label>
            <Input type="email" defaultValue="contact@thegioididong.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Số điện thoại
            </label>
            <Input defaultValue="1800 1234" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Địa chỉ
            </label>
            <Input defaultValue="123 Nguyễn Huệ, Q1, TP.HCM" />
          </div>
        </CardContent>
      </Card>

      {/* Payment settings */}
      <Card>
        <CardHeader>
          <CardTitle>Thanh toán</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Thanh toán khi nhận hàng (COD)</p>
              <p className="text-xs text-gray-500">Cho phép khách hàng thanh toán khi nhận hàng</p>
            </div>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Chuyển khoản ngân hàng</p>
              <p className="text-xs text-gray-500">Thanh toán qua chuyển khoản</p>
            </div>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Ví điện tử (MoMo, ZaloPay)</p>
              <p className="text-xs text-gray-500">Thanh toán qua ví điện tử</p>
            </div>
            <input type="checkbox" defaultChecked className="h-4 w-4" />
          </div>
        </CardContent>
      </Card>

      {/* Shipping settings */}
      <Card>
        <CardHeader>
          <CardTitle>Vận chuyển</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phí ship mặc định
            </label>
            <Input type="number" defaultValue="30000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Miễn phí ship từ
            </label>
            <Input type="number" defaultValue="500000" />
          </div>
        </CardContent>
      </Card>

      {/* Save button */}
      <div className="flex justify-end">
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Lưu thay đổi
        </Button>
      </div>
    </div>
  );
}
