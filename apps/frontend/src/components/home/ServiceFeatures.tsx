export default function ServiceFeatures() {
  const features = [
    {
      icon: "🚚",
      title: "Giao hàng nhanh",
      subtitle: "Miễn phí toàn quốc",
    },
    {
      icon: "⚡",
      title: "1 đổi 1 trong 30 ngày",
      subtitle: "Áp dụng cho sản phẩm lỗi",
    },
    {
      icon: "🛡️",
      title: "Bảo hành chính hãng",
      subtitle: "Tại hơn 2.000 cửa hàng",
    },
    {
      icon: "💳",
      title: "Thanh toán dễ dàng",
      subtitle: "Nhiều hình thức thanh toán",
    },
    {
      icon: "📞",
      title: "Tư vấn miễn phí",
      subtitle: "Hotline 1800 1060",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-soft mb-8">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-gray-200">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
          >
            <span className="text-4xl group-hover:scale-110 transition-transform flex-shrink-0">
              {feature.icon}
            </span>
            <div>
              <div className="font-semibold text-sm text-gray-900 leading-tight mb-1">
                {feature.title}
              </div>
              <div className="text-xs text-gray-text leading-tight">
                {feature.subtitle}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
