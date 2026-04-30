"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const slides = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    subtitle: "Titan mạnh mẽ. Nhẹ. Bền. Đột phá.",
    description: "Chip A17 Pro. Camera 48MP. Titanium cao cấp",
    price: "29.990.000₫",
    bgGradient: "from-slate-900 via-slate-800 to-slate-900",
    image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
    badge: "Mới ra mắt",
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    subtitle: "AI thông minh. Hiệu năng đỉnh cao.",
    description: "Snapdragon 8 Gen 3. S Pen tích hợp. Camera 200MP",
    price: "27.990.000₫",
    bgGradient: "from-purple-900 via-purple-800 to-indigo-900",
    image: "https://cdn.tgdd.vn/Products/Images/42/320721/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
    badge: "Bán chạy",
  },
  {
    id: 3,
    title: "MacBook Air M3",
    subtitle: "Mỏng nhẹ. Mạnh mẽ. Đa năng.",
    description: "Chip M3. Màn hình Liquid Retina. Pin 18 giờ",
    price: "24.990.000₫",
    bgGradient: "from-blue-900 via-blue-800 to-cyan-900",
    image: "https://cdn.tgdd.vn/Products/Images/44/322096/macbook-air-13-inch-m3-2024-16gb-256gb-midnight-thumb-600x600.jpg",
    badge: "Giảm giá",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative rounded-2xl overflow-hidden h-[450px] group shadow-strong">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 bg-gradient-to-br ${slide.bgGradient}`}
          style={{ opacity: index === currentSlide ? 1 : 0 }}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}`}
        >
          <div className="flex items-center justify-between h-full px-12 lg:px-16">
            {/* Content */}
            <div className="text-white max-w-xl z-10">
              {slide.badge && (
                <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-4">
                  {slide.badge}
                </span>
              )}
              <h2 className="text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                {slide.title}
              </h2>
              <p className="text-2xl mb-3 text-white/90">{slide.subtitle}</p>
              <p className="text-base mb-6 text-white/75">{slide.description}</p>
              <div className="mb-8">
                <span className="text-sm text-white/80 block mb-2">Giá chỉ từ</span>
                <div className="text-4xl font-bold text-primary-400">{slide.price}</div>
              </div>
              <div className="flex gap-4">
                <Button variant="primary" size="lg" className="shadow-lg hover:shadow-xl">
                  Mua ngay
                </Button>
                <Button variant="outline" size="lg" className="bg-white/20 backdrop-blur-sm border-white/50 text-white hover:bg-white/30 shadow-md">
                  Xem chi tiết
                </Button>
              </div>
            </div>

            {/* Product Image */}
            <div className="hidden lg:block relative w-[400px] h-[400px] animate-float">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-contain drop-shadow-2xl"
                priority={index === 0}
              />
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full" role="tablist" aria-label="Slide navigation">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
              index === currentSlide ? "bg-white w-10" : "bg-white/50 w-2.5 hover:bg-white/70"
            }`}
            role="tab"
            aria-selected={index === currentSlide}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
