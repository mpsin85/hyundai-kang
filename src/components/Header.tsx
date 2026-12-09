import { ShieldCheck, PhoneCall, MessageCircle, MapPin } from 'lucide-react';
import { SITE } from '@/data/site';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img
            src="/로고.png"
            alt="현대자동차 로고"
            className="h-10 w-16 object-contain"
          />
          <span className="text-lg font-bold tracking-tight text-neutral-900 sm:text-xl">
            강현대 {SITE.name} {SITE.title}의 신차 상담실
          </span>
        </a>
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs font-medium text-neutral-500 md:flex">
            <ShieldCheck className="h-4 w-4 text-[#0068a8]" />
            {SITE.dealer}
          </span>
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-1.5 rounded-full bg-[#002c5f] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#003a7d]"
          >
            <PhoneCall className="h-4 w-4" />
            {SITE.phone}
          </a>
        </div>
      </div>
      <div className="border-t border-neutral-100 bg-neutral-50/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 text-[11px] text-neutral-500 sm:px-6">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3" />
            {SITE.dealer}
          </span>
          <a
            href={SITE.kakaoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-[#fee500] px-3 py-1 text-[11px] font-bold text-[#181600] transition hover:brightness-95"
          >
            <MessageCircle className="h-3 w-3 fill-[#181600]" />
            카카오톡 채팅 문의
          </a>
        </div>
      </div>
    </header>
  );
}
