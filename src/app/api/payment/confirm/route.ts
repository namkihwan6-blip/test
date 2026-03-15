import { NextRequest, NextResponse } from "next/server";

// 토스페이먼츠 결제 승인 API (서버 사이드)
// 시크릿 키는 서버에서만 사용 - 절대 클라이언트에 노출 금지
export async function POST(request: NextRequest) {
  try {
    const { paymentKey, orderId, amount } = await request.json();

    // 토스페이먼츠 결제 승인 요청
    const secretKey = process.env.TOSS_SECRET_KEY;
    if (!secretKey) {
      return NextResponse.json(
        { error: "결제 시스템 설정 오류" },
        { status: 500 }
      );
    }

    const encryptedSecretKey =
      "Basic " + Buffer.from(secretKey + ":").toString("base64");

    const response = await fetch(
      "https://api.tosspayments.com/v1/payments/confirm",
      {
        method: "POST",
        headers: {
          Authorization: encryptedSecretKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ paymentKey, orderId, amount }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || "결제 승인 실패" },
        { status: response.status }
      );
    }

    // TODO: Firebase에 결제 정보 저장
    // await adminDb.collection("payments").add({
    //   userId: ...,
    //   paymentKey,
    //   orderId,
    //   orderName: data.orderName,
    //   amount: data.totalAmount,
    //   status: data.status,
    //   createdAt: new Date().toISOString(),
    // });

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "결제 처리 중 오류가 발생했습니다" },
      { status: 500 }
    );
  }
}
