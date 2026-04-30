"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "iPhone 15 Pro Max",
    subtitle: "Titan mạnh mẽ. Nhẹ. Bền. Đột phá.",
    price: "29.990.000₫",
    bgColor: "bg-gradient-to-r from-gray-900 to-gray-700",
    image: "📱",
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra",
    subtitle: "AI thông minh. Hiệu năng đỉnh cao.",
    price: "27.990.000₫",
    bgColor: "bg-gradient-to-r from-purple-900 to-purple-700",
    image: "📱",
  },
  {
    id: 3,
    title: "MacBook Air M3",
    subtitle: "Mỏng nhẹ. Mạnh mẽ. Đa năng.",
    price: "24.990.000₫",
    bgColor: "bg-gradient-to-r from-blue-900 to-blue-700",
    image: "💻",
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
    <div className="relative rounded-lg overflow-hidden h-[400px] group">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          } ${slide.bgColor}`}
        >
          <div className="flex items-center justify-between h-full px-12">
            <div className="text-white max-w-md">
              <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
              <p className="text-xl mb-6">{slide.subtitle}</p>
              <div className="mb-6">
                <span className="text-sm">Giá chỉ từ</span>
                <div className="text-3xl font-bold text-primary">{slide.price}</div>
              </div>
              <button className="bg-primary hover:bg-primary-dark text-gray-900 font-bold px-8 py-3 rounded-md transition-colors">
                MUA NGAY
              </button>
            </div>
            <div className="text-9xl">{slide.image}</div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
