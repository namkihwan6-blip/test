"use client";

import { motion } from "framer-motion";
import { Star, Quote, Award, Users, Handshake } from "lucide-react";
import { reviews } from "@/data/reviews";

export default function SocialProof() {
  return (
    <section className="py-20 sm:py-28 bg-[#1E293B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-[#F59E0B]">신뢰</span>할 수 있는 전문가
          </h2>
          <p className="text-[#94A3B8] text-lg">
            20년간 쌓아온 전문성과 고객 만족의 결과
          </p>
        </motion.div>

        {/* Agent profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0F172A] border border-white/10 rounded-2xl p-8 mb-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Profile photo placeholder */}
            <div className="w-32 h-32 bg-gradient-to-br from-[#3B82F6] to-[#10B981] rounded-2xl flex items-center justify-center shrink-0">
              <span className="text-4xl font-bold text-white">김</span>
            </div>

            <div className="text-center md:text-left flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">
                김○○ 공인중개사
              </h3>
              <p className="text-[#3B82F6] font-medium mb-4">
                ○○시 공장·창고 전문 20년
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 text-sm">
                <span className="bg-[#1E293B] text-[#94A3B8] px-3 py-1.5 rounded-lg">
                  공인중개사 자격증 제00000호
                </span>
                <span className="bg-[#1E293B] text-[#94A3B8] px-3 py-1.5 rounded-lg">
                  공장·창고·토지 전문
                </span>
                <span className="bg-[#1E293B] text-[#94A3B8] px-3 py-1.5 rounded-lg">
                  법률 자문 연계 서비스
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 shrink-0">
              {[
                { icon: Handshake, number: "1,500+", label: "누적 거래" },
                { icon: Users, number: "3,200+", label: "상담 건수" },
                { icon: Award, number: "98%", label: "만족도" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <stat.icon className="w-6 h-6 text-[#3B82F6] mx-auto mb-2" />
                  <div className="text-xl font-bold text-white">
                    {stat.number}
                  </div>
                  <div className="text-[#94A3B8] text-xs mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Reviews */}
        <div className="grid sm:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#0F172A] border border-white/10 rounded-2xl p-6 hover:border-[#F59E0B]/30 transition-all"
            >
              <Quote className="w-8 h-8 text-[#F59E0B]/30 mb-4" />
              <p className="text-[#94A3B8] leading-relaxed mb-5">
                &ldquo;{review.content}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">{review.name}</div>
                  <div className="text-[#94A3B8] text-sm">{review.type}</div>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
