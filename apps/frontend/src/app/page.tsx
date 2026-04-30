import HeroSlider from "@/components/home/HeroSlider";
import CategoryNav from "@/components/home/CategoryNav";
import ServiceFeatures from "@/components/home/ServiceFeatures";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import FlashSale from "@/components/home/FlashSale";
import BestSellingProducts from "@/components/home/BestSellingProducts";
import PromotionBanners from "@/components/home/PromotionBanners";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-6">
        {/* Category Navigation */}
        <CategoryNav />
        
        {/* Hero Section with Slider and Side Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2">
            <HeroSlider />
          </div>
          <div className="hidden lg:block">
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 text-white hover:scale-105 active:scale-100 transition-all duration-300 cursor-pointer shadow-medium hover:shadow-strong">
                <h3 className="text-lg font-bold mb-2">Laptop chính hãng</h3>
                <p className="text-2xl font-bold mb-4">Giảm đến 30%</p>
                <Button variant="outline" size="sm" className="bg-white/20 backdrop-blur-sm border-white/50 text-white hover:bg-white/30 shadow-md">
                  XEM NGAY →
                </Button>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-700 rounded-xl p-6 text-white hover:scale-105 active:scale-100 transition-all duration-300 cursor-pointer shadow-medium hover:shadow-strong">
                <h3 className="text-lg font-bold mb-2">Phụ kiện giảm sốc</h3>
                <p className="text-2xl font-bold mb-4">Giảm đến 50%</p>
                <Button variant="outline" size="sm" className="bg-white/20 backdrop-blur-sm border-white/50 text-white hover:bg-white/30 shadow-md">
                  MUA NGAY →
                </Button>
              </div>
              <div className="bg-gradient-to-br from-orange-300 to-orange-400 rounded-xl p-6 text-white hover:scale-105 active:scale-100 transition-all duration-300 cursor-pointer shadow-medium hover:shadow-strong">
                <h3 className="text-base font-semibold mb-1 text-orange-900">Trả góp 0%</h3>
                <p className="text-sm mb-3 text-orange-800">Lãi suất 0% - Thủ tục đơn giản</p>
                <Button variant="outline" size="sm" className="bg-white/30 backdrop-blur-sm border-white/60 text-orange-900 hover:bg-white/40 shadow-sm font-semibold">
                  XEM CHI TIẾT →
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Service Features */}
        <ServiceFeatures />

        {/* Featured Categories */}
        <FeaturedCategories />

        {/* Flash Sale */}
        <FlashSale />

        {/* Best Selling Products */}
        <BestSellingProducts />

        {/* Promotion Banners */}
        <PromotionBanners />
      </div>
    </div>
  );
}
