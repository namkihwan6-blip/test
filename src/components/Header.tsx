"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Menu, X, Building2, User, Shield, LogOut } from "lucide-react";

const navLinks = [
  { href: "/#about", label: "회사소개" },
  { href: "/products", label: "상품소개" },
  { href: "/#qna", label: "Q&A" },
];

export default function Header() {
  const { user, profile, loading, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 로고 */}
          <Link href="/" className="flex items-center gap-2 group">
            <Building2 className="w-8 h-8 text-[#3B82F6] group-hover:text-[#F59E0B] transition-colors" />
            <span className="text-xl font-bold text-white">
              골든스푼부동산
            </span>
          </Link>

          {/* 데스크탑 네비게이션 */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* 인증 영역 */}
          <div className="hidden md:flex items-center gap-3">
            {loading ? (
              <div className="w-20 h-8 bg-white/10 rounded animate-pulse" />
            ) : user ? (
              <>
                {profile?.role === "admin" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1 text-[#F59E0B] hover:text-[#FBBF24] text-sm transition-colors"
                  >
                    <Shield className="w-4 h-4" />
                    관리자
                  </Link>
                )}
                <Link
                  href="/mypage"
                  className="flex items-center gap-1 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <User className="w-4 h-4" />
                  마이페이지
                </Link>
                <button
                  onClick={signOut}
                  className="flex items-center gap-1 text-gray-400 hover:text-red-400 text-sm transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  로그아웃
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-300 hover:text-white text-sm transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm px-4 py-2 rounded-lg transition-colors"
                >
                  회원가입
                </Link>
              </>
            )}
          </div>

          {/* 모바일 메뉴 버튼 */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* 모바일 메뉴 */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-gray-300 hover:text-white py-2 text-sm"
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-white/10 pt-3 space-y-2">
              {loading ? null : user ? (
                <>
                  {profile?.role === "admin" && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 text-[#F59E0B] py-2 text-sm"
                    >
                      <Shield className="w-4 h-4" />
                      관리자 페이지
                    </Link>
                  )}
                  <Link
                    href="/mypage"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-gray-300 py-2 text-sm"
                  >
                    <User className="w-4 h-4" />
                    마이페이지
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2 text-red-400 py-2 text-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    로그아웃
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="block text-gray-300 py-2 text-sm"
                  >
                    로그인
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="block text-[#3B82F6] py-2 text-sm"
                  >
                    회원가입
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
