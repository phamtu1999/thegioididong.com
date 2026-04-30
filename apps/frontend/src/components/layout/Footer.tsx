import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Về TGDD</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">Giới thiệu công ty</Link></li>
              <li><Link href="/careers" className="hover:text-white">Tuyển dụng</Link></li>
              <li><Link href="/news" className="hover:text-white">Tin tức</Link></li>
              <li><Link href="/stores" className="hover:text-white">Hệ thống cửa hàng</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Hỗ trợ khách hàng</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/warranty" className="hover:text-white">Chính sách bảo hành</Link></li>
              <li><Link href="/return" className="hover:text-white">Chính sách đổi trả</Link></li>
              <li><Link href="/payment" className="hover:text-white">Hướng dẫn thanh toán</Link></li>
              <li><Link href="/shipping" className="hover:text-white">Chính sách vận chuyển</Link></li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Phương thức thanh toán</h3>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded p-2 text-center text-xs">Visa</div>
              <div className="bg-white rounded p-2 text-center text-xs">Master</div>
              <div className="bg-white rounded p-2 text-center text-xs">JCB</div>
              <div className="bg-white rounded p-2 text-center text-xs">Momo</div>
              <div className="bg-white rounded p-2 text-center text-xs">ZaloPay</div>
              <div className="bg-white rounded p-2 text-center text-xs">COD</div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Liên hệ</h3>
            <ul className="space-y-2 text-sm">
              <li>📞 Hotline: <span className="text-white font-bold">1800 1060</span></li>
              <li>📧 Email: support@tgdd.vn</li>
              <li>🕐 Thời gian: 8:00 - 22:00</li>
              <li className="flex gap-2 mt-4">
                <a href="#" className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded">FB</a>
                <a href="#" className="bg-red-600 hover:bg-red-700 text-white p-2 rounded">YT</a>
                <a href="#" className="bg-pink-600 hover:bg-pink-700 text-white p-2 rounded">IG</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
          <p>© 2026 TGDD Admin Store. All rights reserved.</p>
          <p className="mt-2">Địa chỉ: 128 Trần Quang Khải, P. Tân Định, Q.1, TP.HCM</p>
        </div>
      </div>
    </footer>
  );
}
