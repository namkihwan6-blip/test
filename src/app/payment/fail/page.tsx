"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { XCircle } from "lucide-react";

export default function PaymentFailPage() {
  return (
    <Suspense>
      <PaymentFailContent />
    </Suspense>
  );
}

function PaymentFailContent() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const message = searchParams.get("message");

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0F172A] pt-24 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-8">
            <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">
              결제에 실패했습니다
            </h1>
            <p className="text-gray-400 mb-6">
              {message || "결제 처리 중 오류가 발생했습니다."}
            </p>

            {code && (
              <div className="bg-white/5 rounded-xl p-4 mb-6">
                <span className="text-gray-500 text-sm">오류 코드: </span>
                <span className="text-red-400 text-sm">{code}</span>
              </div>
            )}

            <div className="flex gap-3">
              <Link
                href="/products"
                className="flex-1 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-medium py-3 rounded-xl transition-colors"
              >
                다시 시도
              </Link>
              <Link
                href="/"
                className="flex-1 bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-xl transition-colors"
              >
                홈으로
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
