import { CheckCircle2 } from 'lucide-react';
import { SITE } from '@/data/site';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0b1e33] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 70% 0%, rgba(0,104,168,0.55), transparent 60%), radial-gradient(ellipse 60% 50% at 20% 100%, rgba(0,44,95,0.6), transparent 65%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#7fc4ee]">
          HYUNDAI · MONTHLY OFFER
        </p>
        <h1 className="hyundai-serif text-3xl font-bold leading-[1.25] sm:text-5xl sm:leading-[1.2]">
          이번 달 판매 조건이,
          <br />
          가장 좋습니다.
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
          이번 달 출고 기준, 현대자동차 전 차종의 판매조건을 한 장에 정리했습니다.
          복잡한 혜택은 빼고 실제로 유리한 조건만 안내합니다.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#consult"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-[#0b1e33] transition hover:bg-[#7fc4ee]"
          >
            1분 상담 신청하기
          </a>
          <a
            href="#conditions"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/10"
          >
            차종별 조건표 보기
          </a>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
          {['전 차종 실출고 조건 정리', '방문 없이 전화·카카오톡 상담', '계산부터 계약까지 담당'].map(
            (item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#7fc4ee]" />
                {item}
              </li>
            )
          )}
        </ul>
        <p className="mt-16 text-xs text-white/40">
          상담원 {SITE.name} {SITE.title} · {SITE.dealer}
        </p>
      </div>
    </section>
  );
}
