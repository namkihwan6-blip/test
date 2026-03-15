"use client";

import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import {
  User,
  Mail,
  Calendar,
  CreditCard,
  Package,
} from "lucide-react";

interface Payment {
  id: string;
  orderId: string;
  orderName: string;
  amount: number;
  status: string;
  createdAt: string;
}

export default function MyPage() {
  const { user, profile } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPayments() {
      if (!user) return;
      const fireDb = getDb();
      if (!fireDb) return;
      try {
        const q = query(
          collection(fireDb, "payments"),
          where("userId", "==", user.uid),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(q);
        setPayments(
          snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Payment))
        );
      } catch {
        // 결제 내역이 없거나 인덱스가 없는 경우
      } finally {
        setLoading(false);
      }
    }
    fetchPayments();
  }, [user]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0F172A] pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-white mb-8">마이페이지</h1>

          {/* 프로필 카드 */}
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-6 mb-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-[#3B82F6]" />
              내 정보
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-500 text-sm">이름</p>
                  <p className="text-white">
                    {profile?.displayName || user?.displayName || "미설정"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-500 text-sm">이메일</p>
                  <p className="text-white">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-gray-500 text-sm">가입일</p>
                  <p className="text-white">
                    {user?.metadata?.creationTime
                      ? new Date(user.metadata.creationTime).toLocaleDateString(
                          "ko-KR"
                        )
                      : "-"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 결제 내역 */}
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#F59E0B]" />
              결제 내역
            </h2>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-16 bg-white/5 rounded-xl animate-pulse"
                  />
                ))}
              </div>
            ) : payments.length > 0 ? (
              <div className="space-y-3">
                {payments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between bg-white/5 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5 text-[#3B82F6]" />
                      <div>
                        <p className="text-white font-medium">
                          {payment.orderName}
                        </p>
                        <p className="text-gray-500 text-sm">
                          {new Date(payment.createdAt).toLocaleDateString(
                            "ko-KR"
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[#F59E0B] font-bold">
                        {payment.amount.toLocaleString()}원
                      </p>
                      <p className="text-green-400 text-sm">
                        {payment.status === "DONE" ? "결제완료" : payment.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <CreditCard className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500">결제 내역이 없습니다.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
