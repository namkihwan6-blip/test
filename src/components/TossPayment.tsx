"use client";

import { useEffect, useRef, useState } from "react";
import { loadTossPayments, TossPaymentsWidgets } from "@tosspayments/tosspayments-sdk";
import { useAuth } from "@/context/AuthContext";
import { X } from "lucide-react";

interface TossPaymentProps {
  orderId: string;
  orderName: string;
  amount: number;
  onClose: () => void;
}

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || "test_ck_D5GePWvyJnrK0W0k6q8gLzN97Eoq";

export default function TossPayment({
  orderId,
  orderName,
  amount,
  onClose,
}: TossPaymentProps) {
  const { user } = useAuth();
  const [widgets, setWidgets] = useState<TossPaymentsWidgets | null>(null);
  const [ready, setReady] = useState(false);
  const paymentMethodRef = useRef<HTMLDivElement>(null);
  const agreementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function initToss() {
      const tossPayments = await loadTossPayments(clientKey);
      const customerKey = user?.uid || `guest_${Date.now()}`;
      const w = tossPayments.widgets({ customerKey });
      await w.setAmount({ currency: "KRW", value: amount });
      setWidgets(w);
    }

    initToss();
  }, [amount, user]);

  useEffect(() => {
    if (!widgets) return;

    async function renderWidgets() {
      if (!widgets) return;

      await widgets.renderPaymentMethods({
        selector: "#payment-method",
        variantKey: "DEFAULT",
      });
      await widgets.renderAgreement({
        selector: "#agreement",
        variantKey: "AGREEMENT",
      });
      setReady(true);
    }

    renderWidgets();
  }, [widgets]);

  const handlePayment = async () => {
    if (!widgets) return;

    try {
      await widgets.requestPayment({
        orderId,
        orderName,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
        customerEmail: user?.email || undefined,
        customerName: user?.displayName || undefined,
      });
    } catch (error) {
      console.error("결제 오류:", error);
    }
  };

  return (
    <div className="bg-[#0F172A] border border-white/10 rounded-xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-white font-bold">결제 정보</h4>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white/5 rounded-lg p-4">
        <p className="text-gray-400 text-sm">결제 금액</p>
        <p className="text-2xl font-bold text-[#F59E0B]">
          {amount.toLocaleString()}원
        </p>
      </div>

      {/* 토스페이먼츠 위젯 영역 */}
      <div id="payment-method" ref={paymentMethodRef} />
      <div id="agreement" ref={agreementRef} />

      <button
        onClick={handlePayment}
        disabled={!ready}
        className="w-full bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors text-lg"
      >
        {ready ? `${amount.toLocaleString()}원 결제하기` : "결제 준비 중..."}
      </button>
    </div>
  );
}
