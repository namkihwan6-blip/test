"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "매물 상담은 어떻게 신청하나요?",
    answer:
      "홈페이지 하단의 상담 신청 폼을 작성하시거나, 카카오톡 또는 전화(031-123-4567)로 연락주시면 됩니다. 24시간 이내에 전담 공인중개사가 맞춤 상담을 드립니다.",
  },
  {
    question: "계약금 결제는 안전한가요?",
    answer:
      "토스페이먼츠를 통한 PG 결제 시스템을 사용하여 안전하게 결제됩니다. 모든 거래는 암호화되어 처리되며, 결제 내역은 마이페이지에서 확인하실 수 있습니다.",
  },
  {
    question: "공장/창고 용도변경이 가능한 매물인지 어떻게 확인하나요?",
    answer:
      "모든 매물은 용도지역, 건축법, 환경 규제 등 사전 법률 검토가 완료된 상태입니다. 상세 페이지에서 용도지역 정보를 확인하실 수 있으며, 추가 법률 상담도 무료로 제공합니다.",
  },
  {
    question: "현장 실사는 어떻게 진행되나요?",
    answer:
      "관심 매물이 있으시면 일정을 잡아 직접 현장을 방문합니다. 교통 접근성, 인프라, 주변 환경 등을 함께 확인하며, 전문가의 시각에서 투자 가치를 분석해 드립니다.",
  },
  {
    question: "회원가입 없이도 매물을 볼 수 있나요?",
    answer:
      "네, 상품 소개 페이지에서 모든 매물 정보를 자유롭게 확인하실 수 있습니다. 다만 계약금 결제와 결제 내역 확인을 위해서는 회원가입이 필요합니다.",
  },
  {
    question: "중개 수수료는 얼마인가요?",
    answer:
      "중개 수수료는 부동산 거래신고 등에 관한 법률에 따라 거래 금액에 비례하여 책정됩니다. 정확한 수수료는 매물과 거래 유형에 따라 달라지므로, 상담 시 상세히 안내해 드립니다.",
  },
];

export default function QnASection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="py-20 bg-[#0F172A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#3B82F6]/10 text-[#3B82F6] text-sm font-medium px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-4 h-4" />
            자주 묻는 질문
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Q&A
          </h2>
          <p className="text-gray-400">
            고객님들이 자주 문의하시는 내용을 모았습니다.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1E293B] rounded-xl border border-white/10 overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-medium pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
