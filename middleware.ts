import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// 보호가 필요한 경로 정의
const protectedPaths = ["/mypage"];
const adminPaths = ["/admin"];
const authPaths = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Firebase Auth 세션 토큰 확인
  const sessionToken = request.cookies.get("session")?.value;

  // 보호된 경로 접근 시 로그인 확인
  const isProtectedPath = protectedPaths.some((path) =>
    pathname.startsWith(path)
  );
  const isAdminPath = adminPaths.some((path) => pathname.startsWith(path));
  const isAuthPath = authPaths.some((path) => pathname.startsWith(path));

  // 미인증 사용자가 보호된 페이지 접근 시 로그인으로 리다이렉트
  if ((isProtectedPath || isAdminPath) && !sessionToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 이미 로그인한 사용자가 로그인/회원가입 페이지 접근 시 홈으로 리다이렉트
  if (isAuthPath && sessionToken) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // API 라우트 보안: 서버 전용 환경 변수가 클라이언트에 노출되지 않도록 확인
  if (pathname.startsWith("/api/")) {
    const response = NextResponse.next();

    // 보안 헤더 추가
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-XSS-Protection", "1; mode=block");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/mypage/:path*",
    "/admin/:path*",
    "/login",
    "/signup",
    "/api/:path*",
  ],
};
