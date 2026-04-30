export default function PromotionBanners() {
  const promotions = [
    {
      id: 1,
      title: "Thu cũ đổi mới",
      description: "Trợ giá đến 2.000.000đ",
      bgColor: "bg-gradient-to-r from-blue-500 to-blue-700",
      icon: "🔄",
    },
    {
      id: 2,
      title: "Sinh viên giảm thêm đến 500K",
      description: "Xác thực ngay hôm nay",
      bgColor: "bg-gradient-to-r from-green-500 to-green-700",
      icon: "🎓",
    },
    {
      id: 3,
      title: "Mua online giảm thêm đến 2%",
      description: "Thanh toán online - Ưu đãi ngập tràn",
      bgColor: "bg-gradient-to-r from-orange-500 to-orange-700",
      icon: "🎁",
    },
  ];

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className={`${promo.bgColor} rounded-lg p-6 text-white cursor-pointer hover:scale-105 transition-transform`}
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">{promo.icon}</div>
              <div>
                <h3 className="font-bold text-lg mb-1">{promo.title}</h3>
                <p className="text-sm opacity-90">{promo.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
