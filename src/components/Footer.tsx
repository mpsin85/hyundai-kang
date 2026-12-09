import { CarFront, PhoneCall, MessageCircle, MapPin } from 'lucide-react';
import { SITE } from '@/data/site';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#002c5f]">
                <CarFront className="h-4 w-4 text-white" strokeWidth={1.8} />
              </span>
              <span className="text-sm font-bold text-neutral-900">
                {SITE.name} {SITE.title}의 신차 상담실
              </span>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-neutral-400">
              이번 달 출고 기준 판매조건을 정리해 안내합니다. 조건은 재고와 계약 시점에 따라 달라질 수
              있어, 상담 시 최종 확인을 도와드립니다.
            </p>
          </div>
          <div className="text-sm">
            <p className="text-xs font-bold tracking-[0.18em] text-neutral-400">CONTACT</p>
            <a
              href={SITE.phoneHref}
              className="mt-3 flex items-center gap-2 font-bold text-[#002c5f] hover:underline"
            >
              <PhoneCall className="h-4 w-4" />
              {SITE.phone}
            </a>
            <a
              href={SITE.kakaoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 text-neutral-500 hover:underline"
            >
              <MessageCircle className="h-4 w-4" />
              카카오톡 채팅 문의
            </a>
            <p className="mt-2 flex items-center gap-2 text-neutral-500">
              <MapPin className="h-4 w-4" />
              {SITE.dealer}
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-1.5 border-t border-neutral-100 pt-6 text-xs text-neutral-400 sm:flex-row sm:justify-between">
          <p>© 2025 {SITE.name}. 개인 영업 상담 페이지.</p>
          <p>표시된 금액은 이번 달 출고 기준 예시이며, 실제 조건은 계약 시점에 확정됩니다.</p>
        </div>
      </div>
    </footer>
  );
}
