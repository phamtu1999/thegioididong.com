# Admin Dashboard - E-commerce Management

Admin dashboard cho hệ thống e-commerce, được xây dựng với Next.js 15, React 19, TypeScript và Tailwind CSS.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Form Handling**: React Hook Form + Zod
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios

## 📁 Cấu trúc dự án

```
apps/admin/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (dashboard)/        # Dashboard layout group
│   │   │   ├── dashboard/      # Trang dashboard
│   │   │   ├── products/       # Quản lý sản phẩm
│   │   │   ├── orders/         # Quản lý đơn hàng
│   │   │   ├── customers/      # Quản lý khách hàng
│   │   │   ├── inventory/      # Quản lý kho hàng
│   │   │   ├── stores/         # Quản lý cửa hàng
│   │   │   ├── promotions/     # Quản lý khuyến mãi
│   │   │   ├── reports/        # Báo cáo
│   │   │   └── settings/       # Cài đặt
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page (redirect)
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/             # Layout components
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Header.tsx
│   │   ├── ui/                 # UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── ...
│   │   └── providers/          # Context providers
│   │       └── Providers.tsx
│   ├── lib/
│   │   ├── api/                # API client
│   │   │   └── client.ts
│   │   └── utils/              # Utility functions
│   │       └── cn.ts
│   ├── types/                  # TypeScript types
│   │   └── api.ts
│   └── stores/                 # Zustand stores (future)
├── public/                     # Static assets
├── .env.example                # Environment variables example
├── next.config.mjs             # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies

```

## 🎨 Design System

### Colors

- **Primary**: Blue (#3b82f6)
- **Success**: Green (#22c55e)
- **Warning**: Orange (#f59e0b)
- **Danger**: Red (#ef4444)

### Typography

- **Font**: Inter (Google Fonts)
- **Sizes**: text-sm, text-base, text-lg, text-xl, text-2xl

### Components

Tất cả components tuân theo:

- ✅ React UI Patterns (loading, error, empty states)
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Responsive design
- ✅ Type-safe với TypeScript

## 🛠️ Development

### Prerequisites

- Node.js 20+
- npm hoặc yarn

### Installation

\`\`\`bash

# Install dependencies

cd apps/admin
npm install

# Copy environment variables

cp .env.example .env

# Update .env với API URL và Supabase credentials

\`\`\`

### Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Mở [http://localhost:3001](http://localhost:3001) để xem admin dashboard.

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

### Type Check

\`\`\`bash
npm run type-check
\`\`\`

### Lint

\`\`\`bash
npm run lint
\`\`\`

## 📋 Features

### ✅ Đã implement

- [x] Dashboard layout với sidebar và header
- [x] Dashboard page với thống kê tổng quan
- [x] Products page với danh sách sản phẩm
- [x] UI components cơ bản (Button, Card, Input, Badge)
- [x] Responsive design
- [x] Type-safe API client

### ⏳ Đang phát triển

- [ ] Orders management
- [ ] Customers management
- [ ] Inventory management
- [ ] Stores management
- [ ] Promotions management
- [ ] Reports & analytics
- [ ] Settings
- [ ] Authentication với Supabase
- [ ] Real-time updates
- [ ] Image upload
- [ ] Advanced filtering & search
- [ ] Export data (CSV, Excel)

## 🔐 Authentication

Sử dụng Supabase Auth với JWT tokens:

- Login/Logout
- Role-based access control (ADMIN, SALES, WAREHOUSE)
- Protected routes

## 📡 API Integration

API client được cấu hình tại `src/lib/api/client.ts`:

- Base URL: `http://localhost:8080/api`
- Automatic JWT token injection
- Error handling
- Request/Response interceptors

## 🎯 Best Practices

### Frontend Guidelines

Tuân theo `.antigravity/agents/frontend` guidelines:

- ✅ React 19+ patterns
- ✅ Server Components khi có thể
- ✅ Client Components cho interactivity
- ✅ Loading states (skeleton/spinner)
- ✅ Error boundaries
- ✅ Empty states
- ✅ Optimistic updates

### Code Quality

- ✅ TypeScript strict mode
- ✅ ESLint configuration
- ✅ Consistent naming conventions
- ✅ Component composition
- ✅ Custom hooks for reusability

## 📚 Documentation

- [Next.js 15 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TanStack Query Docs](https://tanstack.com/query/latest)

## 🤝 Contributing

1. Follow `.antigravity` guidelines
2. Write TypeScript
3. Use Tailwind CSS
4. Test components
5. Update documentation

## 📝 License

Private - E-commerce Project
