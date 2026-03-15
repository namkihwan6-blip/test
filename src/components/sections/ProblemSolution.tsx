"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";

const problems = [
  "네이버·직방에선 공장 매물을 찾기 어렵습니다",
  "용도지역 확인 없이 계약하면 인허가 문제 발생",
  "검증 안 된 매물로 시간과 비용 낭비",
];

const solutions = [
  "현장 실사 완료된 매물만 소개합니다",
  "용도지역·건축법·산업단지 규제까지 사전 법률 검토 완료",
  "한 번의 상담으로 맞춤 매물 추천",
];

export default function ProblemSolution() {
  return (
    <section className="py-20 sm:py-28 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            이런 <span className="text-[#F59E0B]">어려움</span>, 겪고 계시지
            않나요?
          </h2>
          <p className="text-[#94A3B8] text-lg">
            공장·창고 매물 찾기, 저희가 해결해드립니다
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
              <span className="text-[#F59E0B] font-semibold text-lg">
                문제점
              </span>
            </div>
            {problems.map((problem, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-[#1E293B] border border-[#F59E0B]/20 rounded-xl p-5"
              >
                <span className="text-[#F59E0B] font-bold text-lg mt-0.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[#94A3B8] leading-relaxed">{problem}</p>
              </div>
            ))}
          </motion.div>

          {/* Arrow for desktop */}
          <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2">
          </div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle className="w-5 h-5 text-[#10B981]" />
              <span className="text-[#10B981] font-semibold text-lg">
                해결책
              </span>
            </div>
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-[#1E293B] border border-[#10B981]/20 rounded-xl p-5"
              >
                <CheckCircle className="w-5 h-5 text-[#10B981] mt-0.5 shrink-0" />
                <p className="text-white leading-relaxed">{solution}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#consultation-form"
            className="inline-flex items-center gap-2 text-[#3B82F6] hover:text-[#60A5FA] transition-colors font-medium"
          >
            전문가에게 직접 상담받기
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
