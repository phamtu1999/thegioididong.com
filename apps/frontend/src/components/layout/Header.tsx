"use client";

import Link from "next/link";
import { Search, Bell, ShoppingCart, User, Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-primary sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Logo and Menu */}
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-gray-800">
              <Menu size={24} />
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-gray-800 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                <span className="text-sm">⚡</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-gray-800 font-bold text-lg leading-tight">TGDD</div>
                <div className="text-gray-700 text-xs">Admin Store</div>
              </div>
            </Link>
          </div>

          {/* Category Dropdown */}
          <div className="hidden lg:block">
            <select className="bg-gray-800 text-white px-4 py-2 rounded-md text-sm font-medium border-none outline-none cursor-pointer">
              <option>📱 Danh mục sản phẩm</option>
              <option>Điện thoại</option>
              <option>Laptop</option>
              <option>Máy tính bảng</option>
              <option>Phụ kiện</option>
              <option>Đồng hồ thông minh</option>
              <option>Âm thanh</option>
            </select>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Bạn tìm gì hôm nay?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pr-10 rounded-md border-none outline-none text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Link href="/notifications" className="relative text-gray-800 hover:text-gray-600">
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
              <span className="hidden lg:block text-xs mt-1">Thông báo</span>
            </Link>

            <Link href="/orders" className="text-gray-800 hover:text-gray-600">
              <div className="flex flex-col items-center">
                <div className="text-2xl">📦</div>
                <span className="hidden lg:block text-xs">Theo dõi</span>
              </div>
            </Link>

            <Link href="/support" className="text-gray-800 hover:text-gray-600">
              <div className="flex flex-col items-center">
                <div className="text-2xl">💬</div>
                <span className="hidden lg:block text-xs">Hỗ trợ</span>
              </div>
            </Link>

            <Link href="/cart" className="relative text-gray-800 hover:text-gray-600">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
              <span className="hidden lg:block text-xs mt-1">Giỏ hàng</span>
            </Link>

            <Link href="/account" className="text-gray-800 hover:text-gray-600">
              <User size={24} />
              <span className="hidden lg:block text-xs mt-1">Tài khoản</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
