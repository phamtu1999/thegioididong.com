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
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3 p-2">
            <div className="text-3xl">{feature.icon}</div>
            <div>
              <div className="font-medium text-sm text-gray-900">{feature.title}</div>
              <div className="text-xs text-gray-500">{feature.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
