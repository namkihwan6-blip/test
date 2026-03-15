"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Maximize,
  Building,
  Tag,
  MessageCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { properties, type Property } from "@/data/properties";

const tabs = ["전체", "공장", "창고", "토지"] as const;

const typeColors: Record<Property["type"], string> = {
  공장: "bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30",
  창고: "bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30",
  토지: "bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/30",
};

export default function PropertyHighlight() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("전체");

  const filtered =
    activeTab === "전체"
      ? properties
      : properties.filter((p) => p.type === activeTab);

  const scrollToForm = () => {
    document.getElementById("consultation-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 sm:py-28 bg-[#1E293B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            <span className="text-[#3B82F6]">엄선된</span> 보유 매물
          </h2>
          <p className="text-[#94A3B8] text-lg">
            현장 실사를 거친 검증된 매물만 소개합니다
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all text-sm sm:text-base cursor-pointer ${
                activeTab === tab
                  ? "bg-[#3B82F6] text-white"
                  : "bg-[#0F172A] text-[#94A3B8] hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Property cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((property) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-[#0F172A] border border-white/10 rounded-2xl overflow-hidden hover:border-[#3B82F6]/50 transition-all group"
              >
                {/* Image placeholder */}
                <div className="h-48 bg-gradient-to-br from-[#1E293B] to-[#0F172A] flex items-center justify-center relative">
                  <Building className="w-16 h-16 text-[#94A3B8]/20" />
                  <Badge
                    className={`absolute top-4 left-4 ${typeColors[property.type]} border`}
                  >
                    {property.type}
                  </Badge>
                  <Badge className="absolute top-4 right-4 bg-white/10 text-white border-white/20">
                    {property.transactionType}
                  </Badge>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#3B82F6] transition-colors">
                    {property.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-[#94A3B8] text-sm">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{property.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#94A3B8] text-sm">
                      <Maximize className="w-4 h-4 shrink-0" />
                      <span>
                        대지 {property.landArea}
                        {property.buildingArea &&
                          ` / 건물 ${property.buildingArea}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Tag className="w-4 h-4 shrink-0 text-[#94A3B8]" />
                      <span className="text-[#94A3B8]">
                        {property.zoning}
                      </span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {property.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs bg-[#1E293B] text-[#94A3B8] px-2.5 py-1 rounded-md"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="text-[#3B82F6] font-bold text-lg mb-4">
                    {property.price}
                  </div>

                  {/* CTA */}
                  <Button
                    onClick={scrollToForm}
                    className="w-full bg-[#3B82F6]/10 text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    상세 문의
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
