"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, ShoppingCart, Zap } from "lucide-react";
import { useState, useEffect } from "react";

const flashSaleProducts = [
  {
    id: 1,
    name: "iPhone 14 Pro 128GB",
    price: 22990000,
    originalPrice: 27990000,
    discount: 18,
    rating: 4.8,
    sold: 45,
    stock: 100,
    image: "https://cdn.tgdd.vn/Products/Images/42/289700/iphone-14-pro-vang-thumb-600x600.jpg",
  },
  {
    id: 2,
    name: "Samsung Galaxy Z Flip5 256GB",
    price: 18990000,
    originalPrice: 23990000,
    discount: 21,
    rating: 4.7,
    sold: 38,
    stock: 80,
    image: "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-z-flip5-xanh-256gb-thumb-600x600.jpg",
  },
  {
    id: 3,
    name: "iPad Gen 10 WiFi 64GB",
    price: 9490000,
    originalPrice: 11990000,
    discount: 21,
    rating: 4.6,
    sold: 52,
    stock: 120,
    image: "https://cdn.tgdd.vn/Products/Images/522/289031/ipad-gen-10-2022-wifi-blue-thumb-600x600.jpg",
  },
  {
    id: 4,
    name: "AirPods 3 Lightning",
    price: 3990000,
    originalPrice: 5290000,
    discount: 25,
    rating: 4.9,
    sold: 67,
    stock: 150,
    image: "https://cdn.tgdd.vn/Products/Images/54/247508/tai-nghe-bluetooth-airpods-3-lightning-charge-apple-mpny3-thumb-600x600.jpg",
  },
  {
    id: 5,
    name: "Apple Watch SE 2023 40mm",
    price: 5990000,
    originalPrice: 7990000,
    discount: 25,
    rating: 4.7,
    sold: 41,
    stock: 90,
    image: "https://cdn.tgdd.vn/Products/Images/7077/325536/apple-watch-se-2023-40mm-vien-nhom-day-cao-su-thumb-600x600.jpg",
  },
  {
    id: 6,
    name: "Xiaomi Redmi Buds 4 Pro",
    price: 1290000,
    originalPrice: 1990000,
    discount: 35,
    rating: 4.5,
    sold: 89,
    stock: 200,
    image: "https://cdn.tgdd.vn/Products/Images/54/307832/tai-nghe-bluetooth-true-wireless-xiaomi-redmi-buds-4-pro-thumb-600x600.jpg",
  },
];

export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 34,
    seconds: 56,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reset to 3 hours when countdown ends
          hours = 3;
          minutes = 0;
          seconds = 0;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "₫";
  };

  const getStockPercentage = (sold: number, stock: number) => {
    return (sold / stock) * 100;
  };

  return (
    <section className="mb-12" aria-labelledby="flash-sale-heading">
      {/* Header with Countdown */}
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 rounded-t-xl shadow-strong p-6 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
              <Zap className="w-8 h-8 text-yellow-300 fill-yellow-300 animate-pulse" strokeWidth={2} />
            </div>
            <div>
              <h2 id="flash-sale-heading" className="text-2xl md:text-3xl font-extrabold text-white flex items-center gap-2">
                FLASH SALE
                <span className="text-yellow-300 animate-bounce">⚡</span>
              </h2>
              <p className="text-white/90 text-sm font-medium">Giảm giá cực sốc - Số lượng có hạn</p>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-3">
            <span className="text-white font-semibold text-sm hidden md:block">KẾT THÚC TRONG:</span>
            <div className="flex items-center gap-2">
              <div className="bg-white rounded-lg px-3 py-2 min-w-[60px] text-center shadow-lg">
                <div className="text-2xl font-bold text-red-600 leading-none">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-gray-600 font-medium uppercase mt-1">Giờ</div>
              </div>
              <span className="text-white text-2xl font-bold">:</span>
              <div className="bg-white rounded-lg px-3 py-2 min-w-[60px] text-center shadow-lg">
                <div className="text-2xl font-bold text-red-600 leading-none">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-gray-600 font-medium uppercase mt-1">Phút</div>
              </div>
              <span className="text-white text-2xl font-bold">:</span>
              <div className="bg-white rounded-lg px-3 py-2 min-w-[60px] text-center shadow-lg">
                <div className="text-2xl font-bold text-red-600 leading-none animate-pulse">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-[10px] text-gray-600 font-medium uppercase mt-1">Giây</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="bg-white rounded-b-xl shadow-soft p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {flashSaleProducts.map((product) => {
            const stockPercentage = getStockPercentage(product.sold, product.stock);
            
            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <div className="bg-white border-2 border-red-100 rounded-xl p-3 transition-all duration-300 hover:shadow-hover hover:-translate-y-1 hover:border-red-300">
                  {/* Discount Badge */}
                  <div className="mb-2">
                    <span className="inline-block bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-md">
                      -{product.discount}%
                    </span>
                  </div>

                  {/* Product Image */}
                  <div className="relative aspect-square mb-3 bg-white rounded-lg overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Name */}
                  <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 min-h-[40px] leading-tight">
                    {product.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-3">
                    <div className="text-red-600 font-bold text-lg mb-1">
                      {formatPrice(product.price)}
                    </div>
                    <div className="text-gray-400 text-xs line-through">
                      {formatPrice(product.originalPrice)}
                    </div>
                  </div>

                  {/* Stock Progress Bar */}
                  <div className="mb-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600 font-medium">
                        Đã bán {product.sold}
                      </span>
                      <span className="text-xs text-red-600 font-semibold">
                        {stockPercentage.toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-red-500 to-orange-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${stockPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white font-semibold py-2 px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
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
            );
          })}
        </div>

        {/* View All Link */}
        <div className="text-center mt-6">
          <Link 
            href="/flash-sale" 
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold text-sm group"
          >
            Xem tất cả Flash Sale
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
