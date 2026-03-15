import type { Metadata } from "next";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const siteUrl = "https://goldspoon02.vercel.app"; // ← 배포 후 실제 도메인으로 교체

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "공장·창고·토지 전문 공인중개사 | 검증된 매물, 무료 상담",
    template: "%s | 공장·창고·토지 전문 중개",
  },
  description:
    "20년 경력 공인중개사가 현장 실사 완료한 공장, 창고, 토지 매물만 엄선. 용도지역·건축법 사전 법률 검토 완료. 무료 맞춤 매물 상담 신청하세요.",
  alternates: {
    canonical: siteUrl,
    languages: { ko: `${siteUrl}/` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "공장·창고·토지 전문 | 검증된 매물만 중개합니다",
    description:
      "20년 경력 공인중개사의 검증된 공장·창고·토지 매물. 법률 검토 완료, 즉시 무료 상담 가능.",
    siteName: "공장·창고·토지 전문 공인중개사",
    locale: "ko_KR",
    images: [
      {
        url: `${siteUrl}/KakaoTalk.png`,
        width: 1200,
        height: 630,
        alt: "공장·창고·토지 전문 공인중개사 - 검증된 매물, 무료 상담",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "공장·창고·토지 전문 | 검증된 매물만 중개합니다",
    description:
      "20년 경력 공인중개사가 직접 확인한 공장·창고·토지 매물. 무료 상담 신청하세요.",
    images: [`${siteUrl}/KakaoTalk.png`],
  },
  keywords: [
    "공장 임대",
    "공장 매매",
    "창고 임대",
    "창고 매매",
    "토지 매매",
    "산업용 부동산",
    "공인중개사",
    "물류창고",
    "공장 용도지역",
    "토지 개발",
  ],
  icons: {
    icon: [{ url: "/KakaoTalk.png", sizes: "192x192", type: "image/png" }],
    shortcut: "/KakaoTalk.png",
    apple: [{ url: "/KakaoTalk.png", sizes: "180x180" }],
  },
  category: "real estate",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cafe24+Danjunghae&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "○○공인중개사사무소",
              description:
                "공장·창고·토지 전문 공인중개사. 20년 경력, 현장 실사 완료 매물만 소개.",
              url: siteUrl,
              image: `${siteUrl}/KakaoTalk.png`,
              address: {
                "@type": "PostalAddress",
                addressLocality: "○○시",
                addressRegion: "경기도",
                addressCountry: "KR",
              },
              telephone: "031-123-4567",
              priceRange: "$$",
              areaServed: {
                "@type": "State",
                name: "경기도",
              },
              sameAs: ["https://pf.kakao.com/_example"],
            }),
          }}
        />
      </head>
      <body
        className="antialiased"
        style={{
          fontFamily:
            "'Cafe24 Danjunghae', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif",
        }}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
