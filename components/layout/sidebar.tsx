"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  Grid3x3,
  ClipboardList,
  BarChart3,
  Settings,
  LogOut,
  Package,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Tables", href: "/tables", icon: Grid3x3 },
  { name: "Orders", href: "/orders", icon: ClipboardList },
  { name: "Inventory", href: "/inventory", icon: Package },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const index = navigation.findIndex(
      (item) => pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
    );
    if (index !== -1) {
      setActiveIndex(index);
    }
  }, [pathname]);

  return (
    <div className="fixed left-0 top-0 z-50 flex h-screen w-20 flex-col items-center border-r border-white/[0.06] bg-secondary py-5 shadow-[8px_0_30px_-20px_rgba(20,35,30,0.6)]">
      {/* Logo */}
      <div className="mb-8">
        <Image
          src="/restro-pos-mark.svg"
          alt="Restro POS"
          width={48}
          height={48}
          priority
          className="h-12 w-12 rounded-xl shadow-lg"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-2 w-full px-3 relative">
        {/* Animated Background */}
        <div
          className="absolute left-3 h-14 w-14 rounded-2xl bg-primary shadow-[0_8px_20px_-10px_rgba(185,101,62,0.8)] transition-all duration-300 ease-out"
          style={{
            top: `${activeIndex * (56 + 8)}px`,
          }}
        />

        {navigation.map((item, index) => {
          const isActive = pathname === item.href || 
            (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative z-10 flex h-14 flex-col items-center justify-center gap-1 rounded-2xl py-3 transition-all duration-200",
                isActive
                  ? "text-white"
                  : "text-gray-400 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.name}</span>
              
              {/* Tooltip */}
              <span className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <Link
        href="/login"
        className="flex flex-col items-center justify-center gap-1 py-3 text-gray-400 hover:text-white transition-colors"
      >
        <LogOut className="w-5 h-5" />
        <span className="text-[10px] font-medium">Logout</span>
      </Link>
    </div>
  );
}
