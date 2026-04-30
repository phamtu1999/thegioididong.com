# TGDD Frontend - E-commerce Store

Ứng dụng frontend cho hệ thống thương mại điện tử TGDD (Thế Giới Di Động).

## Công nghệ sử dụng

- **Next.js 16** - React Framework
- **TypeScript** - Type Safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Zustand** - State Management
- **React Query** - Data Fetching
- **Axios** - HTTP Client

## Cài đặt

```bash
# Cài đặt dependencies
npm install

# Copy file môi trường
cp .env.example .env

# Chạy development server
npm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:3001

## Cấu trúc thư mục

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (shop)/            # Shop pages (products, cart, checkout)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── layout/           # Layout components (Header, Footer)
│   ├── home/             # Home page components
│   ├── products/         # Product components
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and configurations
├── hooks/                # Custom React hooks
├── services/             # API services
└── types/                # TypeScript types
```

## Tính năng chính

### Trang chủ

- ✅ Hero slider với banner quảng cáo
- ✅ Danh mục sản phẩm nổi bật
- ✅ Sản phẩm bán chạy
- ✅ Banner khuyến mãi
- ✅ Tính năng dịch vụ

### Header

- ✅ Logo và menu
- ✅ Thanh tìm kiếm
- ✅ Dropdown danh mục
- ✅ Giỏ hàng
- ✅ Thông báo
- ✅ Tài khoản người dùng

### Footer

- ✅ Thông tin công ty
- ✅ Hỗ trợ khách hàng
- ✅ Phương thức thanh toán
- ✅ Liên hệ và mạng xã hội

## Scripts

```bash
# Development
npm run dev

# Build production
npm run build

# Start production server
npm run start

# Lint code
npm run lint

# Type check
npm run type-check
```

## Biến môi trường

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Tính năng sắp tới

- [ ] Trang chi tiết sản phẩm
- [ ] Giỏ hàng và thanh toán
- [ ] Đăng nhập / Đăng ký
- [ ] Quản lý tài khoản
- [ ] Theo dõi đơn hàng
- [ ] Đánh giá sản phẩm
- [ ] Wishlist
- [ ] So sánh sản phẩm
- [ ] Tìm kiếm nâng cao
- [ ] Bộ lọc sản phẩm

## License

Private - All rights reserved
