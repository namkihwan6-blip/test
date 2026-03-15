"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { CheckCircle } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <Suspense>
      <PaymentSuccessContent />
    </Suspense>
  );
}

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const amount = searchParams.get("amount");
  const paymentKey = searchParams.get("paymentKey");

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0F172A] pt-24 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-8">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">
              결제가 완료되었습니다
            </h1>
            <p className="text-gray-400 mb-6">
              계약금이 정상적으로 결제되었습니다.
            </p>

            <div className="bg-white/5 rounded-xl p-4 text-left space-y-2 mb-6">
              {orderId && (
                <div className="flex justify-between">
                  <span className="text-gray-500 text-sm">주문번호</span>
                  <span className="text-white text-sm">{orderId}</span>
                </div>
              )}
              {amount && (
                <div className="flex justify-between">
                  <span className="text-gray-500 text-sm">결제금액</span>
                  <span className="text-[#F59E0B] font-bold">
                    {Number(amount).toLocaleString()}원
                  </span>
                </div>
              )}
              {paymentKey && (
                <div className="flex justify-between">
                  <span className="text-gray-500 text-sm">결제키</span>
                  <span className="text-white text-sm truncate max-w-[200px]">
                    {paymentKey}
                  </span>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Link
                href="/mypage"
                className="flex-1 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-medium py-3 rounded-xl transition-colors"
              >
                마이페이지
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
