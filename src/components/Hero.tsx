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
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] lg:grid-cols-[1fr_300px]">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#7fc4ee]">
              PERSONAL CONSULTATION
            </p>
            <h2 className="hyundai-serif mt-4 text-2xl font-bold leading-snug text-white sm:text-4xl">
              강현대 강신명 과장의
              <br />
              신차 상담실
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              영업사원이면 누구나 차를 팔 수 있는 시대, 그래서 '누구에게 사느냐'가 더 중요합니다.
              한곳만 바라본 12년의 시간으로 증명한 진심, 내 가족의 차를 고르는 마음으로 끝까지{' '}
              <span className="whitespace-nowrap">곁에 있겠습니다.</span>
            </p>
            <div className="mt-7 flex flex-wrap gap-2 text-xs font-semibold text-white/70">
              <span className="rounded-full border border-white/15 px-3 py-1.5">현대자동차 가경대리점</span>
              <span className="rounded-full border border-white/15 px-3 py-1.5">자동차 영업 12년</span>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden border-t border-white/10 lg:min-h-0 lg:border-l lg:border-t-0">
            <img
              src="/내사진압축.jpg"
              alt="강신명 과장"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1e33]/35 via-transparent to-transparent" />
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-12 sm:mt-20 sm:pt-16">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#7fc4ee]">
            HYUNDAI · MONTHLY OFFER
          </p>
        <h1 className="hyundai-serif text-3xl font-bold leading-[1.25] sm:text-5xl sm:leading-[1.2]">
          26년 12월!
          <br />
          연말 그랜져, 산타페, 포터 무이자 60개월 할부!
        </h1>
        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/75 sm:text-lg">
          연말 출고 기준, 현대자동차 인기 차종의 핵심 혜택을 한 장에 정리했습니다.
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
          {SITE.name} {SITE.title} · {SITE.dealer}
        </p>
        </div>
      </div>
    </section>
  );
}
