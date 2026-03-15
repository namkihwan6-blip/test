"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { getDb } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import {
  Users,
  CreditCard,
  Package,
  Shield,
  AlertTriangle,
} from "lucide-react";

interface UserData {
  uid: string;
  email: string;
  displayName: string;
  role: string;
  createdAt: string;
}

interface PaymentData {
  id: string;
  userId: string;
  orderId: string;
  orderName: string;
  amount: number;
  status: string;
  createdAt: string;
}

export default function AdminPage() {
  const { profile } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);
  const [payments, setPayments] = useState<PaymentData[]>([]);
  const [activeTab, setActiveTab] = useState<"users" | "payments">("users");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const fireDb = getDb();
      if (!fireDb) { setLoading(false); return; }
      try {
        // 사용자 목록
        const usersSnap = await getDocs(
          query(collection(fireDb, "users"), orderBy("createdAt", "desc"))
        );
        setUsers(
          usersSnap.docs.map((doc) => doc.data() as UserData)
        );

        // 결제 목록
        const paymentsSnap = await getDocs(
          query(collection(fireDb, "payments"), orderBy("createdAt", "desc"))
        );
        setPayments(
          paymentsSnap.docs.map(
            (doc) => ({ id: doc.id, ...doc.data() } as PaymentData)
          )
        );
      } catch {
        // Firestore 인덱스 미생성 또는 권한 없음
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // 관리자가 아닌 경우
  if (profile && profile.role !== "admin") {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-[#0F172A] pt-24 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-white mb-2">
              접근 권한이 없습니다
            </h1>
            <p className="text-gray-400">관리자 계정으로 로그인해주세요.</p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#0F172A] pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="w-8 h-8 text-[#F59E0B]" />
            <h1 className="text-3xl font-bold text-white">관리자 페이지</h1>
          </div>

          {/* 통계 카드 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-6 h-6 text-[#3B82F6]" />
                <span className="text-gray-400">전체 회원</span>
              </div>
              <p className="text-3xl font-bold text-white">{users.length}</p>
            </div>
            <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="w-6 h-6 text-[#F59E0B]" />
                <span className="text-gray-400">총 결제</span>
              </div>
              <p className="text-3xl font-bold text-white">
                {payments.length}건
              </p>
            </div>
            <div className="bg-[#1E293B] rounded-2xl border border-white/10 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Package className="w-6 h-6 text-green-400" />
                <span className="text-gray-400">총 매출</span>
              </div>
              <p className="text-3xl font-bold text-[#F59E0B]">
                {payments
                  .reduce((sum, p) => sum + (p.amount || 0), 0)
                  .toLocaleString()}
                원
              </p>
            </div>
          </div>

          {/* 탭 */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === "users"
                  ? "bg-[#3B82F6] text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              <Users className="w-4 h-4 inline mr-1.5" />
              회원 관리
            </button>
            <button
              onClick={() => setActiveTab("payments")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === "payments"
                  ? "bg-[#3B82F6] text-white"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              <CreditCard className="w-4 h-4 inline mr-1.5" />
              결제 관리
            </button>
          </div>

          {/* 데이터 테이블 */}
          <div className="bg-[#1E293B] rounded-2xl border border-white/10 overflow-hidden">
            {loading ? (
              <div className="p-6 space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-12 bg-white/5 rounded animate-pulse"
                  />
                ))}
              </div>
            ) : activeTab === "users" ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        이름
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        이메일
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        권한
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        가입일
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr
                        key={u.uid}
                        className="border-b border-white/5 hover:bg-white/5"
                      >
                        <td className="p-4 text-white">
                          {u.displayName || "-"}
                        </td>
                        <td className="p-4 text-gray-400">{u.email}</td>
                        <td className="p-4">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              u.role === "admin"
                                ? "bg-[#F59E0B]/20 text-[#F59E0B]"
                                : "bg-white/10 text-gray-400"
                            }`}
                          >
                            {u.role === "admin" ? "관리자" : "일반"}
                          </span>
                        </td>
                        <td className="p-4 text-gray-500 text-sm">
                          {u.createdAt
                            ? new Date(u.createdAt).toLocaleDateString("ko-KR")
                            : "-"}
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="p-8 text-center text-gray-500"
                        >
                          등록된 회원이 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        주문번호
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        상품명
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        금액
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        상태
                      </th>
                      <th className="text-left text-gray-400 text-sm font-medium p-4">
                        결제일
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr
                        key={p.id}
                        className="border-b border-white/5 hover:bg-white/5"
                      >
                        <td className="p-4 text-white text-sm">{p.orderId}</td>
                        <td className="p-4 text-gray-300">{p.orderName}</td>
                        <td className="p-4 text-[#F59E0B] font-bold">
                          {p.amount?.toLocaleString()}원
                        </td>
                        <td className="p-4">
                          <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400">
                            {p.status === "DONE" ? "완료" : p.status}
                          </span>
                        </td>
                        <td className="p-4 text-gray-500 text-sm">
                          {p.createdAt
                            ? new Date(p.createdAt).toLocaleDateString("ko-KR")
                            : "-"}
                        </td>
                      </tr>
                    ))}
                    {payments.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="p-8 text-center text-gray-500"
                        >
                          결제 내역이 없습니다.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
