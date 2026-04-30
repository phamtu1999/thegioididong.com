"use client";

import Link from "next/link";

const categories = [
  { icon: "📱", name: "Điện thoại", href: "/categories/dien-thoai", bg: "bg-gradient-to-br from-blue-500 to-blue-600", isHot: true },
  { icon: "💻", name: "Laptop", href: "/categories/laptop", bg: "bg-gradient-to-br from-purple-500 to-purple-600", isHot: true },
  { icon: "📱", name: "Máy tính bảng", href: "/categories/may-tinh-bang", bg: "bg-gradient-to-br from-green-500 to-green-600", isHot: false },
  { icon: "🎧", name: "Tai nghe", href: "/categories/tai-nghe", bg: "bg-gradient-to-br from-orange-500 to-orange-600", isHot: true },
  { icon: "⌚", name: "Đồng hồ", href: "/categories/dong-ho", bg: "bg-gradient-to-br from-red-500 to-red-600", isHot: false },
  { icon: "🖥️", name: "PC, Màn hình", href: "/categories/pc", bg: "bg-gradient-to-br from-indigo-500 to-indigo-600", isHot: false },
  { icon: "📞", name: "Sim, Thẻ cào", href: "/categories/sim", bg: "bg-gradient-to-br from-yellow-500 to-yellow-600", isHot: false },
  { icon: "📰", name: "Tin công nghệ", href: "/news", bg: "bg-gradient-to-br from-pink-500 to-pink-600", isHot: false },
];

export default function FeaturedCategories() {
  return (
    <section className="mb-10" aria-labelledby="categories-heading">
      <h2 id="categories-heading" className="text-2xl font-bold text-gray-900 mb-6">
        Danh mục nổi bật
      </h2>
      <div className="bg-white rounded-xl shadow-soft p-6">
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="relative flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-medium"
            >
              {/* Hot Badge */}
              {category.isHot && (
                <div className="absolute -top-1 -right-1 z-10">
                  <span className="flex items-center justify-center w-6 h-6 bg-gradient-to-br from-red-500 to-orange-500 text-white text-[10px] font-bold rounded-full shadow-md animate-pulse">
                    🔥
                  </span>
                </div>
              )}
              
              {/* Icon with gradient background */}
              <div className={`w-14 h-14 flex items-center justify-center ${category.bg} rounded-full group-hover:scale-110 transition-transform shadow-md relative overflow-hidden`}>
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="text-2xl relative z-10 drop-shadow-sm">{category.icon}</span>
              </div>
              
              <span className={`text-xs text-center font-medium leading-tight ${
                category.isHot ? 'text-gray-900 font-semibold' : 'text-gray-700'
              }`}>
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
