export default function PromotionBanners() {
  const promotions = [
    {
      id: 1,
      icon: "🔄",
      title: "Thu cũ đổi mới",
      description: "Trợ giá đến 2.000.000đ",
      bgGradient: "from-blue-500 to-blue-700",
    },
    {
      id: 2,
      icon: "🎓",
      title: "Sinh viên giảm thêm đến 500K",
      description: "Xác thực ngay hôm nay",
      bgGradient: "from-green-500 to-green-700",
    },
    {
      id: 3,
      icon: "🎁",
      title: "Mua online giảm thêm đến 2%",
      description: "Thanh toán online - Ưu đãi ngập tràn",
      bgGradient: "from-orange-500 to-orange-700",
    },
  ];

  return (
    <section className="mb-12" aria-labelledby="promotions-heading">
      <h2 id="promotions-heading" className="sr-only">Khuyến mãi đặc biệt</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className={`bg-gradient-to-br ${promo.bgGradient} rounded-xl p-6 text-white cursor-pointer hover:scale-105 active:scale-100 transition-all duration-300 shadow-medium hover:shadow-strong group`}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                <span className="text-3xl">{promo.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1.5 leading-tight">{promo.title}</h3>
                <p className="text-sm opacity-90 leading-tight mb-3">{promo.description}</p>
                <button className="text-sm font-medium hover:underline">
                  Xem chi tiết →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
