"use client";

import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ContainerScroll,
  BentoGrid,
  BentoCell,
  ContainerScale,
} from "@/components/blocks/hero-gallery-scroll-animation";

const IMAGES = [
  "https://images.unsplash.com/photo-1565610222536-ef125c59da2e?q=80&w=2400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2400&auto=format&fit=crop",
];

export default function Hero() {
  const scrollToForm = () => {
    document
      .getElementById("consultation-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <ContainerScroll className="h-[350vh] bg-[#0F172A]">
      <BentoGrid className="sticky left-0 top-0 z-0 h-screen w-full p-4">
        {IMAGES.map((imageUrl, index) => (
          <BentoCell
            key={index}
            className="overflow-hidden rounded-xl shadow-xl"
          >
            <img
              className="size-full object-cover object-center brightness-75"
              src={imageUrl}
              alt=""
            />
          </BentoCell>
        ))}
      </BentoGrid>

      <ContainerScale className="relative z-10 text-center">
        <div className="inline-flex items-center gap-2 bg-[#3B82F6]/10 border border-[#3B82F6]/30 rounded-full px-4 py-2 mb-8 backdrop-blur-sm">
          <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
          <span className="text-[#94A3B8] text-sm">즉시 상담 가능</span>
        </div>

        <h1 className="max-w-xl text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white leading-tight">
          공장·창고·토지,
          <br />
          <span className="text-[#3B82F6]">검증된 매물</span>만
          <br />
          중개합니다
        </h1>

        <p className="my-6 max-w-xl text-sm text-[#94A3B8] md:text-base leading-relaxed">
          20년 경력 공인중개사가 직접 확인한 매물
          <span className="mx-2 text-[#3B82F6]">|</span>
          법률 검토 완료
          <span className="mx-2 text-[#3B82F6]">|</span>
          즉시 상담 가능
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={scrollToForm}
            className="bg-[#3B82F6] hover:bg-[#2563EB] text-white text-base px-8 py-5 rounded-xl cursor-pointer"
          >
            <Phone className="w-5 h-5 mr-2" />
            무료 매물 상담 신청
          </Button>
          <a
            href="https://pf.kakao.com/_example"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B]/10 text-base px-8 py-2.5 rounded-xl transition-colors"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            카카오톡으로 빠른 문의
          </a>
        </div>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { number: "20년+", label: "업력" },
            { number: "1,500건+", label: "누적 거래" },
            { number: "98%", label: "고객 만족도" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-white">
                {stat.number}
              </div>
              <div className="text-[#94A3B8] text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </ContainerScale>
    </ContainerScroll>
  );
}
