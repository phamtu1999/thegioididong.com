"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart } from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "iPhone 15 Pro Max 256GB",
    price: 29990000,
    originalPrice: 33990000,
    discount: 12,
    rating: 4.8,
    reviews: 123,
    image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
    badge: "Trả góp 0%",
    badgeColor: "bg-green-50 text-green-700",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra 12GB 256GB",
    price: 28490000,
    originalPrice: 30990000,
    discount: 8,
    rating: 4.7,
    reviews: 90,
    image: "https://cdn.tgdd.vn/Products/Images/42/320721/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
    badge: "Giảm sốc",
    badgeColor: "bg-red-50 text-danger",
  },
  {
    id: 3,
    name: "MacBook Air M3 13 inch 2024",
    price: 24990000,
    originalPrice: 27990000,
    discount: 11,
    rating: 4.9,
    reviews: 84,
    image: "https://cdn.tgdd.vn/Products/Images/44/322096/macbook-air-13-inch-m3-2024-16gb-256gb-midnight-thumb-600x600.jpg",
    badge: "Mới",
    badgeColor: "bg-blue-50 text-blue-700",
  },
  {
    id: 4,
    name: "iPad Air 5 WiFi 64GB",
    price: 14990000,
    originalPrice: 16990000,
    discount: 12,
    rating: 4.6,
    reviews: 72,
    image: "https://cdn.tgdd.vn/Products/Images/522/247517/ipad-air-5-wifi-purple-thumb-600x600.jpg",
    badge: "Trả góp 0%",
    badgeColor: "bg-green-50 text-green-700",
  },
  {
    id: 5,
    name: "Apple Watch Series 9 GPS 41mm",
    price: 8490000,
    originalPrice: 10490000,
    discount: 19,
    rating: 4.8,
    reviews: 86,
    image: "https://cdn.tgdd.vn/Products/Images/7077/309016/apple-watch-s9-gps-41mm-vien-nhom-day-cao-su-thumb-600x600.jpg",
    badge: "Giảm sốc",
    badgeColor: "bg-red-50 text-danger",
  },
  {
    id: 6,
    name: "AirPods Pro 2 USB-C",
    price: 5490000,
    originalPrice: 6490000,
    discount: 15,
    rating: 4.9,
    reviews: 112,
    image: "https://cdn.tgdd.vn/Products/Images/54/289780/tai-nghe-bluetooth-airpods-pro-2-usb-c-charge-apple-mqd83-thumb-600x600.jpg",
    badge: "Hot",
    badgeColor: "bg-orange-50 text-orange-700",
  },
  {
    id: 7,
    name: "Loa JBL Charge 5 Bluetooth",
    price: 3390000,
    originalPrice: 4900000,
    discount: 31,
    rating: 4.7,
    reviews: 65,
    image: "https://cdn.tgdd.vn/Products/Images/2162/281602/loa-bluetooth-jbl-charge-5-den-thumb-600x600.jpg",
    badge: "Giảm sốc",
    badgeColor: "bg-red-50 text-danger",
  },
  {
    id: 8,
    name: "Chuột Logitech MX Master 3S",
    price: 2190000,
    originalPrice: 2990000,
    discount: 27,
    rating: 4.8,
    reviews: 58,
    image: "https://cdn.tgdd.vn/Products/Images/86/289090/chuot-khong-day-logitech-mx-master-3s-den-thumb-600x600.jpg",
    badge: "Mới",
    badgeColor: "bg-blue-50 text-blue-700",
  },
];

const tabs = [
  { id: "best-seller", name: "Bán chạy nhất", icon: "🔥" },
  { id: "phones", name: "Điện thoại", icon: "📱" },
  { id: "laptops", name: "Laptop", icon: "💻" },
  { id: "tablets", name: "Máy tính bảng", icon: "📱" },
  { id: "accessories", name: "Phụ kiện", icon: "🎧" },
  { id: "watches", name: "Đồng hồ", icon: "⌚" },
];

export default function BestSellingProducts() {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "₫";
  };

  return (
    <section className="mb-12" aria-labelledby="best-selling-heading">
      <div className="flex items-center justify-between mb-6">
        <h2 id="best-selling-heading" className="text-2xl font-bold text-gray-900">
          Sản phẩm bán chạy
        </h2>
        <Link 
          href="/products" 
          className="text-sm text-secondary-600 hover:text-secondary-700 font-semibold flex items-center gap-1 group"
        >
          Xem tất cả 
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-t-xl shadow-soft overflow-hidden">
        <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-200">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(index)}
              className={`flex items-center gap-2 px-6 py-3.5 text-sm font-medium whitespace-nowrap transition-all relative ${
                index === activeTab
                  ? "text-secondary-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
              role="tab"
              aria-selected={index === activeTab}
            >
              <span className="text-base">{tab.icon}</span>
              {tab.name}
              {index === activeTab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="bg-white rounded-b-xl shadow-soft p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className={`bg-white border border-gray-200 rounded-xl p-3 transition-all duration-300 ${
                hoveredProduct === product.id ? "shadow-hover -translate-y-1" : "shadow-soft"
              }`}>
                {/* Badge */}
                {product.badge && (
                  <div className="mb-2">
                    <span className={`inline-block ${product.badgeColor} text-xs font-medium px-2 py-1 rounded-md`}>
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Product Image */}
                <div className="relative aspect-square mb-3 bg-white rounded-lg overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={`object-contain transition-transform duration-300 ${
                      hoveredProduct === product.id ? "scale-105" : "scale-100"
                    }`}
                  />
                </div>

                {/* Product Name */}
                <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[40px] leading-tight">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex" role="img" aria-label={`Rating: ${product.rating} out of 5 stars`}>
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
                  <span className="text-xs text-gray-text-light">({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="mb-3">
                  <div className="text-danger font-bold text-lg mb-1">
                    {formatPrice(product.price)}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-text-light text-xs line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-xs font-medium text-danger bg-red-50 px-1.5 py-0.5 rounded">
                      -{product.discount}%
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <button 
                  className={`w-full bg-danger hover:bg-danger-light text-white font-medium py-2 px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    hoveredProduct === product.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    // Add to cart logic
                  }}
                >
                  <ShoppingCart size={16} />
                  <span className="text-sm">Mua ngay</span>
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
