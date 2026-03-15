"use client";

import { useState } from "react";
import Link from "next/link";
import { properties } from "@/data/properties";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import {
  MapPin,
  Ruler,
  Tag,
  ArrowRight,
  Factory,
  Warehouse,
  Mountain,
} from "lucide-react";

const tabs = ["전체", "공장", "창고", "토지"] as const;

const typeIcon = {
  공장: Factory,
  창고: Warehouse,
  토지: Mountain,
};

const typeColor = {
  공장: "bg-blue-500/20 text-blue-400",
  창고: "bg-green-500/20 text-green-400",
  토지: "bg-amber-500/20 text-amber-400",
};

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("전체");

  const filtered =
    activeTab === "전체"
      ? properties
      : properties.filter((p) => p.type === activeTab);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0F172A] pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            상품 소개
          </h1>
          <p className="text-gray-400 mb-8">
            검증된 매물만 엄선하여 소개합니다.
          </p>

          {/* 탭 필터 */}
          <div className="flex gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-[#3B82F6] text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 상품 목록 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => {
              const Icon = typeIcon[property.type];
              return (
                <Link
                  key={property.id}
                  href={`/products/${property.id}`}
                  className="group bg-[#1E293B] rounded-2xl border border-white/10 hover:border-[#3B82F6]/50 transition-all overflow-hidden"
                >
                  {/* 상단 타입 표시 */}
                  <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] p-6 pb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${typeColor[property.type]}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {property.type}
                      </span>
                      <span className="text-xs text-gray-500">
                        {property.transactionType}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                      {property.title}
                    </h3>
                  </div>

                  <div className="p-6 pt-2 space-y-3">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      {property.location}
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Ruler className="w-4 h-4 text-gray-500" />
                      토지 {property.landArea}
                      {property.buildingArea &&
                        ` / 건물 ${property.buildingArea}`}
                    </div>
                    <div className="flex items-center gap-2 text-[#F59E0B] font-bold">
                      <Tag className="w-4 h-4" />
                      {property.price}
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {property.features.slice(0, 3).map((f) => (
                        <span
                          key={f}
                          className="text-xs bg-white/5 text-gray-400 px-2 py-1 rounded"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-end text-[#3B82F6] text-sm font-medium pt-2 group-hover:gap-2 transition-all">
                      상세보기
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
