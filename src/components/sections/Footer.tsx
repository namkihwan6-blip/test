import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              ○○공인중개사사무소
            </h3>
            <div className="space-y-3 text-[#94A3B8] text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>경기도 ○○시 ○○로 123, 1층</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <a
                  href="tel:031-123-4567"
                  className="hover:text-white transition-colors"
                >
                  031-123-4567
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <a
                  href="mailto:info@example.com"
                  className="hover:text-white transition-colors"
                >
                  info@example.com
                </a>
              </div>
            </div>
          </div>

          {/* Registration info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">사업자 정보</h3>
            <div className="space-y-2 text-[#94A3B8] text-sm">
              <p>대표자: 김○○</p>
              <p>중개등록번호: 제00000-0000-00000호</p>
              <p>사업자등록번호: 000-00-00000</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">바로가기</h3>
            <div className="space-y-2 text-[#94A3B8] text-sm">
              <a
                href="https://pf.kakao.com/_example"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white transition-colors"
              >
                카카오톡 채널
              </a>
              <a
                href="#"
                className="block hover:text-white transition-colors"
              >
                블로그
              </a>
              <a
                href="#"
                className="block hover:text-white transition-colors"
              >
                인스타그램
              </a>
              <a
                href="#"
                className="block hover:text-white transition-colors"
              >
                개인정보처리방침
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-[#94A3B8] text-sm">
          <p>
            &copy; {new Date().getFullYear()} ○○공인중개사사무소. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
