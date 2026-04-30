"use client";

import Link from "next/link";

const categories = [
  { icon: "📱", name: "Điện thoại", href: "/categories/dien-thoai" },
  { icon: "💻", name: "Laptop", href: "/categories/laptop" },
  { icon: "📱", name: "Máy tính bảng", href: "/categories/may-tinh-bang" },
  { icon: "🎧", name: "Phụ kiện", href: "/categories/phu-kien" },
  { icon: "⌚", name: "Đồng hồ", href: "/categories/dong-ho" },
  { icon: "🖥️", name: "PC, Máy in", href: "/categories/pc-may-in" },
  { icon: "📞", name: "Sim, Thẻ cào", href: "/categories/sim-the-cao" },
  { icon: "📰", name: "Tin công nghệ", href: "/news" },
  { icon: "🔧", name: "Dịch vụ", href: "/services" },
];

export default function CategoryNav() {
  return (
    <div className="bg-white rounded-xl shadow-soft mb-6 overflow-hidden">
      <nav aria-label="Product categories">
        <div className="flex items-center overflow-x-auto scrollbar-hide divide-x divide-gray-200">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="flex items-center gap-2.5 px-4 py-3 hover:bg-gray-50 whitespace-nowrap transition-colors group min-w-fit flex-1 justify-center"
            >
              <span className="text-xl group-hover:scale-110 transition-transform">{category.icon}</span>
              <span className="text-sm font-medium text-gray-900 group-hover:text-secondary-700 transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
