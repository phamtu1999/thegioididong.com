"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { useState, useEffect } from "react";

export function Header() {
  const [hasNotifications, setHasNotifications] = useState(true);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        document.getElementById("admin-search")?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-gray-200 bg-white px-6 shadow-sm">
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            id="admin-search"
            type="search"
            placeholder='Tìm kiếm... (nhấn "/" để focus)'
            className="pl-10 pr-16 border-gray-300 focus:border-primary-500 focus:ring-primary-500 shadow-sm"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs font-semibold text-gray-500 bg-gray-100 border border-gray-300 rounded">
            /
          </kbd>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="relative rounded-full p-2 hover:bg-gray-100 transition-colors group">
          <Bell className="h-5 w-5 text-gray-600 group-hover:text-gray-900 transition-colors" strokeWidth={2} />
          {hasNotifications && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          )}
        </button>
      </div>
    </header>
  );
}
