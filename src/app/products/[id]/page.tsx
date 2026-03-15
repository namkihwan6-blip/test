"use client";

import { use, useState } from "react";
import Link from "next/link";
import { properties } from "@/data/properties";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import TossPayment from "@/components/TossPayment";
import {
  MapPin,
  Ruler,
  Tag,
  Building,
  CheckCircle,
  ArrowLeft,
  CreditCard,
  Factory,
  Warehouse,
  Mountain,
} from "lucide-react";

const typeIcon = {
  공장: Factory,
  창고: Warehouse,
  토지: Mountain,
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const property = properties.find((p) => p.id === id);
  const [showPayment, setShowPayment] = useState(false);

  if (!property) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-[#0F172A] pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white mb-4">
              매물을 찾을 수 없습니다
            </h1>
            <Link
              href="/products"
              className="text-[#3B82F6] hover:text-[#60A5FA]"
            >
              목록으로 돌아가기
            </Link>
          </div>
        </main>
      </>
    );
  }

  const Icon = typeIcon[property.type];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0F172A] pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 뒤로가기 */}
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            목록으로
          </Link>

          {/* 메인 카드 */}
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden">
            {/* 헤더 */}
            <div className="bg-gradient-to-r from-[#3B82F6]/20 to-[#1E293B] p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#3B82F6]" />
                </div>
                <div>
                  <span className="text-[#3B82F6] text-sm font-medium">
                    {property.type} · {property.transactionType}
                  </span>
                  <h1 className="text-2xl md:text-3xl font-bold text-white">
                    {property.title}
                  </h1>
                </div>
              </div>
              <p className="text-gray-300 text-lg">{property.description}</p>
            </div>

            {/* 상세 정보 */}
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4">
                  <MapPin className="w-5 h-5 text-[#3B82F6] mt-0.5" />
                  <div>
                    <p className="text-gray-500 text-sm">위치</p>
                    <p className="text-white font-medium">
                      {property.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4">
                  <Tag className="w-5 h-5 text-[#F59E0B] mt-0.5" />
                  <div>
                    <p className="text-gray-500 text-sm">가격</p>
                    <p className="text-[#F59E0B] font-bold text-lg">
                      {property.price}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4">
                  <Ruler className="w-5 h-5 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500 text-sm">토지 면적</p>
                    <p className="text-white font-medium">
                      {property.landArea}
                    </p>
                  </div>
                </div>

                {property.buildingArea && (
                  <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4">
                    <Building className="w-5 h-5 text-purple-400 mt-0.5" />
                    <div>
                      <p className="text-gray-500 text-sm">건물 면적</p>
                      <p className="text-white font-medium">
                        {property.buildingArea}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* 용도지역 */}
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-gray-500 text-sm mb-1">용도지역</p>
                <p className="text-white font-medium">{property.zoning}</p>
              </div>

              {/* 특징 */}
              <div>
                <h3 className="text-lg font-bold text-white mb-3">
                  주요 특징
                </h3>
                <div className="space-y-2">
                  {property.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-gray-300"
                    >
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* 구분선 */}
              <div className="border-t border-white/10" />

              {/* 결제 / 계약금 버튼 */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#3B82F6]" />
                  계약금 결제
                </h3>
                <p className="text-gray-400 text-sm">
                  토스페이먼츠를 통해 안전하게 계약금을 결제할 수 있습니다.
                </p>

                {!showPayment ? (
                  <button
                    onClick={() => setShowPayment(true)}
                    className="w-full md:w-auto bg-[#3B82F6] hover:bg-[#2563EB] text-white font-medium px-8 py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    계약금 결제하기
                  </button>
                ) : (
                  <TossPayment
                    orderId={`order-${property.id}-${Date.now()}`}
                    orderName={`${property.title} 계약금`}
                    amount={1000000}
                    onClose={() => setShowPayment(false)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
