"use client";

import Link from "next/link";
import { Search, Bell, ShoppingCart, User, Menu, Heart, Package, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      if (!supabase) return;
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    if (!supabase) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <header className="bg-primary-500 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button 
              className="lg:hidden text-gray-900 hover:text-gray-800 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-gray-900 text-primary-500 rounded-lg w-10 h-10 flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
                <span className="text-xl">⚡</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-gray-900 font-bold text-lg leading-tight">TGDD</div>
                <div className="text-gray-800 text-[10px] font-medium">Storefront</div>
              </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-6">
            <form className="relative" role="search">
              <label htmlFor="search-input" className="sr-only">
                Tìm kiếm sản phẩm
              </label>
              <input
                id="search-input"
                type="search"
                placeholder="Bạn tìm gì hôm nay?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 px-4 pr-10 rounded-full border-none outline-none text-sm shadow-soft focus:shadow-medium transition-shadow"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
            </form>
          </div>

          {/* Actions */}
          <nav className="flex items-center gap-1" aria-label="User navigation">
            <Link 
              href="/wishlist" 
              className="hidden lg:flex flex-col items-center justify-center text-gray-900 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
            >
              <Heart size={20} className="mb-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <span className="text-[10px] font-medium">Yêu thích</span>
            </Link>

            <Link 
              href="/notifications" 
              className="relative flex flex-col items-center justify-center text-gray-900 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
            >
              <div className="relative mb-0.5">
                <Bell size={20} className="group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <span className="absolute -top-1 -right-1.5 bg-danger-light text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  3
                </span>
              </div>
              <span className="text-[10px] font-medium">Thông báo</span>
            </Link>

            <Link 
              href="/orders" 
              className="hidden md:flex flex-col items-center justify-center text-gray-900 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
            >
              <Package size={20} className="mb-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <span className="text-[10px] font-medium">Đơn hàng</span>
            </Link>

            <Link 
              href="/cart" 
              className="relative flex flex-col items-center justify-center text-gray-900 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
            >
              <div className="relative mb-0.5">
                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <span className="absolute -top-1 -right-1.5 bg-danger-light text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  2
                </span>
              </div>
              <span className="text-[10px] font-medium">Giỏ hàng</span>
            </Link>

            {user ? (
              <div className="flex items-center gap-1">
                <Link 
                  href="/account" 
                  className="flex flex-col items-center justify-center text-gray-900 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
                >
                  <User size={20} className="mb-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  <span className="text-[10px] font-medium truncate max-w-[80px]">
                    {user.user_metadata?.full_name || user.email?.split('@')[0]}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex flex-col items-center justify-center text-gray-900 hover:text-red-700 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
                  title="Đăng xuất"
                >
                  <LogOut size={20} className="mb-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  <span className="text-[10px] font-medium">Thoát</span>
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="flex flex-col items-center justify-center text-gray-900 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-white/20 transition-all group min-w-[64px]"
              >
                <User size={20} className="mb-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                <span className="text-[10px] font-medium">Tài khoản</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
