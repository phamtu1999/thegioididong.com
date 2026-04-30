"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

const categories = [
  { icon: "📱", name: "Điện thoại", href: "/categories/dien-thoai" },
  { icon: "💻", name: "Laptop", href: "/categories/laptop" },
  { icon: "📱", name: "Máy tính bảng", href: "/categories/may-tinh-bang" },
  { icon: "🎧", name: "Phụ kiện", href: "/categories/phu-kien" },
  { icon: "⌚", name: "Đồng hồ thông minh", href: "/categories/dong-ho" },
  { icon: "💻", name: "PC, Máy in", href: "/categories/pc-may-in" },
  { icon: "🎮", name: "Sim, Thẻ cào", href: "/categories/sim-the-cao" },
  { icon: "🎵", name: "Tin công nghệ", href: "/news" },
  { icon: "🔧", name: "Dịch vụ tiện ích", href: "/services" },
];

export default function CategoryNav() {
  return (
    <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
      <div className="flex items-center overflow-x-auto scrollbar-hide">
        {categories.map((category, index) => (
          <Link
            key={index}
            href={category.href}
            className="flex items-center gap-2 px-4 py-3 hover:bg-gray-50 whitespace-nowrap border-r border-gray-100 last:border-r-0 transition-colors group"
          >
            <span className="text-2xl">{category.icon}</span>
            <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">
              {category.name}
            </span>
            <ChevronRight size={16} className="text-gray-400 group-hover:text-primary-dark" />
          </Link>
        ))}
      </div>
    </div>
  );
}
