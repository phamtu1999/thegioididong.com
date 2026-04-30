// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

// Pagination
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Common types
export interface Product {
  id: string;
  name: string;
  slug: string;
  skuBase: string;
  description: string;
  basePrice: number;
  thumbnailUrl: string;
  images: string[];
  specifications: Record<string, any>;
  status: "active" | "inactive";
  isFeatured: boolean;
  brand?: Brand;
  category?: Category;
  createdAt: string;
  updatedAt: string;
}

export interface ProductSku {
  id: string;
  productId: string;
  skuCode: string;
  priceOverride?: number;
  stockTotal: number;
  attributeValues: Record<string, any>;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  parentId?: string;
  status: "active" | "inactive";
  createdAt: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  status: "active" | "inactive";
  isFeatured: boolean;
  productCount?: number;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  orderNumber: string;
  totalAmount: number;
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentMethod: string;
  shippingAddress: string;
  items: OrderItem[];
  createdAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  skuId: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  revenueGrowth: number;
  ordersGrowth: number;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  tier: "MEMBER" | "S-MEM" | "S-VIP";
  status: "ACTIVE" | "INACTIVE";
  totalSpent?: number;
  totalOrders?: number;
  lastOrderDate?: string;
  createdAt: string;
}
