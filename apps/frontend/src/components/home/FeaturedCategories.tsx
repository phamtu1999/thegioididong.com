"use client";

import Link from "next/link";

const categories = [
  { icon: "📱", name: "Điện thoại", href: "/categories/dien-thoai" },
  { icon: "💻", name: "Laptop", href: "/categories/laptop" },
  { icon: "📱", name: "Máy tính bảng", href: "/categories/may-tinh-bang" },
  { icon: "🎧", name: "Tai nghe", href: "/categories/tai-nghe" },
  { icon: "⌚", name: "Đồng hồ", href: "/categories/dong-ho" },
  { icon: "🔊", name: "Loa Bluetooth", href: "/categories/loa" },
  { icon: "📷", name: "Sạc dự phòng", href: "/categories/sac-du-phong" },
  { icon: "🖱️", name: "Chuột máy tính", href: "/categories/chuot" },
  { icon: "⌨️", name: "Xem thêm", href: "/categories" },
];

export default function FeaturedCategories() {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Danh mục nổi bật</h2>
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <span className="text-xs text-center text-gray-700 group-hover:text-primary-dark font-medium">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
