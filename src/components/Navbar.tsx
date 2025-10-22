"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bus,
  Menu,
  X,
  User,
  LogOut,
  Phone,
  Bell,
  MapPin,
  Ticket,
  ChevronDown,
  Clock,
  HeadphonesIcon,
  Handshake,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "./ui/dropdown-menu";

// Tuyến phổ biến cho mega menu
const popularRoutes = [
  { from: "Hà Nội", to: "Hải Phòng", icon: "🏙️" },
  { from: "Hà Nội", to: "Sapa", icon: "⛰️" },
  { from: "TP.HCM", to: "Đà Lạt", icon: "🌸" },
  { from: "TP.HCM", to: "Vũng Tàu", icon: "🏖️" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showRoutesMenu, setShowRoutesMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const isActive = (path: string) => pathname === path;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl group"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-blue-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Bus className="h-6 w-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                BusGo
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              <Link
                href="/"
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  isActive("/")
                    ? "text-primary bg-primary/10"
                    : "text-gray-700 hover:text-primary hover:bg-gray-100"
                }`}
              >
                Trang chủ
              </Link>

              {/* Tuyến xe - Mega Menu */}
              <div className="relative group">
                <button
                  className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-primary hover:bg-gray-100 rounded-lg transition-all flex items-center gap-1"
                  onMouseEnter={() => setShowRoutesMenu(true)}
                  onMouseLeave={() => setShowRoutesMenu(false)}
                >
                  <MapPin className="w-4 h-4" />
                  Tuyến xe
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Dropdown Menu */}
                {showRoutesMenu && (
                  <div
                    className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 p-4 animate-fade-in"
                    onMouseEnter={() => setShowRoutesMenu(true)}
                    onMouseLeave={() => setShowRoutesMenu(false)}
                  >
                    <div className="text-xs font-semibold text-gray-500 mb-3 uppercase">
                      Tuyến phổ biến
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {popularRoutes.map((route, idx) => (
                        <Link
                          key={idx}
                          href={`/search-results?from=${route.from}&to=${route.to}`}
                          className="flex items-center gap-2 p-3 rounded-lg hover:bg-primary/10 transition-colors group"
                        >
                          <span className="text-2xl">{route.icon}</span>
                          <div className="flex-1">
                            <div className="text-xs font-medium text-gray-700 group-hover:text-primary">
                              {route.from} → {route.to}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/blog"
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  isActive("/blog")
                    ? "text-primary bg-primary/10"
                    : "text-gray-700 hover:text-primary hover:bg-gray-100"
                }`}
              >
                Blog
              </Link>

              <Link
                href="/my-bookings"
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-1 ${
                  isActive("/my-bookings")
                    ? "text-primary bg-primary/10"
                    : "text-gray-700 hover:text-primary hover:bg-gray-100"
                }`}
              >
                <Ticket className="w-4 h-4" />
                Vé của tôi
              </Link>

              <Link
                href="/faq"
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-1 ${
                  isActive("/faq")
                    ? "text-primary bg-primary/10"
                    : "text-gray-700 hover:text-primary hover:bg-gray-100"
                }`}
              >
                <HeadphonesIcon className="w-4 h-4" />
                Hỗ trợ
              </Link>

              <Link
                href="/become-partner"
                className="px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg hover:scale-105"
              >
                <Handshake className="w-4 h-4" />
                Đối tác
              </Link>
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                  3
                </Badge>
              </Button>

              {/* User Menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-white" />
                      </div>
                      <span className="font-semibold">
                        {user.email?.split("@")[0]}
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Tài khoản của tôi</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => router.push("/my-bookings")}
                    >
                      <Ticket className="mr-2 h-4 w-4" />
                      Vé đã đặt
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      Thông tin cá nhân
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Bell className="mr-2 h-4 w-4" />
                      Thông báo
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Đăng xuất
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center gap-2">
                  <Button asChild variant="ghost">
                    <Link href="/auth">Đăng nhập</Link>
                  </Button>
                  <Button
                    asChild
                    className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700 shadow-md"
                  >
                    <Link href="/auth">Đăng ký</Link>
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-4">
                <Link
                  href="/"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive("/") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Trang chủ
                </Link>
                <Link
                  href="/blog"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive("/blog") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Blog
                </Link>
                <Link
                  href="/my-bookings"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive("/my-bookings")
                      ? "text-primary"
                      : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Vé của tôi
                </Link>
                <Link
                  href="/faq"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive("/faq") ? "text-primary" : "text-foreground"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  FAQ
                </Link>

                {user ? (
                  <>
                    <Link
                      href="/my-bookings"
                      className={`text-sm font-medium transition-colors hover:text-primary ${
                        isActive("/my-bookings")
                          ? "text-primary"
                          : "text-foreground"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Đặt vé của tôi
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="text-sm font-medium transition-colors hover:text-primary text-foreground text-left"
                    >
                      Đăng xuất
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth"
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      isActive("/auth") ? "text-primary" : "text-foreground"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Đăng nhập
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
