import HeroSlider from "@/components/home/HeroSlider";
import CategoryNav from "@/components/home/CategoryNav";
import ServiceFeatures from "@/components/home/ServiceFeatures";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import BestSellingProducts from "@/components/home/BestSellingProducts";
import PromotionBanners from "@/components/home/PromotionBanners";

export default function HomePage() {
  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Category Navigation */}
        <CategoryNav />
        
        {/* Hero Section with Slider and Side Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <div className="lg:col-span-2">
            <HeroSlider />
          </div>
          <div className="hidden lg:block">
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Laptop chính hãng</h3>
                <p className="text-2xl font-bold mb-2">Giảm đến 30%</p>
                <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium">
                  XEM NGAY
                </button>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-700 rounded-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Phụ kiện giảm sốc</h3>
                <p className="text-2xl font-bold mb-2">Giảm đến 50%</p>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                  MUA NGAY
                </button>
              </div>
              <div className="bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Trả góp 0%</h3>
                <p className="text-sm mb-2">Lãi suất 0% - Thủ tục đơn giản</p>
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium">
                  XEM CHI TIẾT
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Service Features */}
        <ServiceFeatures />

        {/* Featured Categories */}
        <FeaturedCategories />

        {/* Best Selling Products */}
        <BestSellingProducts />

        {/* Promotion Banners */}
        <PromotionBanners />
      </div>
    </div>
  );
}
