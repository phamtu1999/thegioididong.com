"use client";

import Link from "next/link";
import { Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max 256GB",
    price: 29990000,
    originalPrice: 33990000,
    discount: 12,
    rating: 4.8,
    reviews: 123,
    image: "📱",
    badge: "Trả góp 0%",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra 12GB 256GB",
    price: 28490000,
    originalPrice: 30990000,
    discount: 8,
    rating: 4.7,
    reviews: 90,
    image: "📱",
    badge: "Giảm sốc",
  },
  {
    id: 3,
    name: "MacBook Air M3 13 inch 2024",
    price: 24990000,
    originalPrice: 27990000,
    discount: 11,
    rating: 4.9,
    reviews: 84,
    image: "💻",
    badge: "Mới",
  },
  {
    id: 4,
    name: "iPad Air 5 WiFi 64GB",
    price: 14990000,
    originalPrice: 16990000,
    discount: 12,
    rating: 4.6,
    reviews: 72,
    image: "📱",
    badge: "Trả góp 0%",
  },
  {
    id: 5,
    name: "Apple Watch Series 9 GPS 41mm",
    price: 8490000,
    originalPrice: 10490000,
    discount: 19,
    rating: 4.8,
    reviews: 86,
    image: "⌚",
    badge: "Giảm sốc",
  },
  {
    id: 6,
    name: "AirPods Pro 2 USB-C",
    price: 5490000,
    originalPrice: 6490000,
    discount: 15,
    rating: 4.9,
    reviews: 112,
    image: "🎧",
    badge: "Hot",
  },
  {
    id: 7,
    name: "Loa JBL Charge 5 Bluetooth",
    price: 3390000,
    originalPrice: 4900000,
    discount: 31,
    rating: 4.7,
    reviews: 65,
    image: "🔊",
    badge: "Giảm sốc",
  },
  {
    id: 8,
    name: "Chuột Logitech MX Master 3S",
    price: 2190000,
    originalPrice: 2990000,
    discount: 27,
    rating: 4.8,
    reviews: 58,
    image: "🖱️",
    badge: "Mới",
  },
];

const tabs = [
  { id: "best-seller", name: "Bán chạy nhất" },
  { id: "phones", name: "Điện thoại" },
  { id: "laptops", name: "Laptop" },
  { id: "tablets", name: "Máy tính bảng" },
  { id: "accessories", name: "Phụ kiện" },
  { id: "watches", name: "Đồng hồ" },
];

export default function BestSellingProducts() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Sản phẩm bán chạy</h2>
        <Link href="/products" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          Xem tất cả →
        </Link>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-t-lg shadow-sm overflow-x-auto scrollbar-hide">
        <div className="flex border-b">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              className={`px-6 py-3 text-sm font-medium whitespace-nowrap ${
                index === 0
                  ? "text-primary-dark border-b-2 border-primary-dark"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="bg-white rounded-b-lg shadow-sm p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow group"
            >
              {/* Badge */}
              {product.badge && (
                <div className="mb-2">
                  <span className="inline-block bg-red-500 text-white text-xs px-2 py-1 rounded">
                    {product.badge}
                  </span>
                </div>
              )}

              {/* Product Image */}
              <div className="text-6xl text-center mb-4 group-hover:scale-105 transition-transform">
                {product.image}
              </div>

              {/* Product Name */}
              <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[40px]">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-500">({product.reviews})</span>
              </div>

              {/* Price */}
              <div className="mb-2">
                <div className="text-red-600 font-bold text-lg">
                  {formatPrice(product.price)}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-xs line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-xs text-red-600 font-medium">
                    -{product.discount}%
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
