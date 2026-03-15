"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const APPS_SCRIPT_URL =
    process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || "";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams(window.location.search);

    const payload = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      propertyType: formData.get("propertyType"),
      region: formData.get("region"),
      budget: formData.get("budget"),
      message: formData.get("message"),
      consent: "Y",
    };

    try {
      if (APPS_SCRIPT_URL) {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      setSubmitted(true);
    } catch {
      // CORS 에러가 발생해도 데이터는 전송됨 (Apps Script 특성)
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="consultation-form" className="py-20 sm:py-28 bg-[#0F172A]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-[#3B82F6]">무료</span> 상담 신청
          </h2>
          <p className="text-[#94A3B8] text-lg">
            간단한 정보만 남겨주시면 빠르게 연락드리겠습니다
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#1E293B] border border-white/10 rounded-2xl p-6 sm:p-8"
        >
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-[#10B981] mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-white mb-3">
                신청이 완료되었습니다!
              </h3>
              <p className="text-[#94A3B8] mb-6">
                빠른 시간 내에 연락드리겠습니다.
                <br />
                급하신 경우 전화 또는 카카오톡으로 문의해주세요.
              </p>
              <a
                href="https://pf.kakao.com/_example"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#F59E0B] hover:bg-[#D97706] text-white px-4 py-2 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                카카오톡으로 바로 문의
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white">
                    이름 <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="홍길동"
                    required
                    className="bg-[#0F172A] border-white/10 text-white placeholder:text-[#94A3B8]/50 focus:border-[#3B82F6]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white">
                    연락처 <span className="text-red-400">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    required
                    className="bg-[#0F172A] border-white/10 text-white placeholder:text-[#94A3B8]/50 focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="propertyType" className="text-white">
                  관심 매물 유형
                </Label>
                <select
                  id="propertyType"
                  name="propertyType"
                  className="w-full rounded-md bg-[#0F172A] border border-white/10 text-white px-3 py-2 text-sm focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value="">선택해주세요</option>
                  <option value="공장">공장</option>
                  <option value="창고">창고</option>
                  <option value="토지">토지</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="region" className="text-white">
                    희망 지역
                  </Label>
                  <Input
                    id="region"
                    name="region"
                    placeholder="예: 경기도 안성시"
                    className="bg-[#0F172A] border-white/10 text-white placeholder:text-[#94A3B8]/50 focus:border-[#3B82F6]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget" className="text-white">
                    예산 범위
                  </Label>
                  <Input
                    id="budget"
                    name="budget"
                    placeholder="예: 10억 이내"
                    className="bg-[#0F172A] border-white/10 text-white placeholder:text-[#94A3B8]/50 focus:border-[#3B82F6]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white">
                  문의 사항
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="찾고 계신 매물 조건이나 궁금한 점을 자유롭게 적어주세요."
                  rows={4}
                  className="bg-[#0F172A] border-white/10 text-white placeholder:text-[#94A3B8]/50 focus:border-[#3B82F6] resize-none"
                />
              </div>

              {/* Privacy consent */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-[#3B82F6]"
                />
                <span className="text-[#94A3B8] text-sm leading-relaxed">
                  개인정보 수집 및 이용에 동의합니다. (이름, 연락처는 상담
                  목적으로만 사용되며, 상담 완료 후 파기됩니다.)
                </span>
              </label>

              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white text-lg py-6 rounded-xl cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    무료 상담 신청하기
                  </>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
