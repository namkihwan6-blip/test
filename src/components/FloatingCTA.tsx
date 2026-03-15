"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://pf.kakao.com/_example"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#F59E0B] hover:bg-[#D97706] rounded-full flex items-center justify-center shadow-lg shadow-[#F59E0B]/30 transition-all hover:scale-110"
        aria-label="카카오톡 문의"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
      <a
        href="tel:031-123-4567"
        className="w-14 h-14 bg-[#10B981] hover:bg-[#059669] rounded-full flex items-center justify-center shadow-lg shadow-[#10B981]/30 transition-all hover:scale-110"
        aria-label="전화 문의"
      >
        <Phone className="w-6 h-6 text-white" />
      </a>
    </div>
  );
}
