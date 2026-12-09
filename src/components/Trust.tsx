import { SITE } from '@/data/site';

const STATS = [
  { value: `${SITE.years}년`, label: '자동차 영업' },
  { value: SITE.consultCount, label: '누적 상담' },
  { value: SITE.satisfaction, label: '고객 만족도' },
];

export default function Trust() {
  return (
    <section className="bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-[#0b1e33] to-[#12365c] text-white shadow-lg">
              <div>
                <p className="hyundai-serif text-3xl font-bold">{SITE.name}</p>
                <p className="mt-1 text-xs tracking-[0.2em] text-white/70">{SITE.title}</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-neutral-400">
              TRUST SIGNATURE
            </p>
          </div>
          <div>
            <h2 className="hyundai-serif text-2xl font-bold leading-snug text-neutral-900 sm:text-4xl">
              조건은 표로,
              <br className="sm:hidden" /> 결정은 사람과 하십시오.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-neutral-500">
              {SITE.intro}
            </p>
            <div className="mt-9 grid max-w-lg grid-cols-3 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-5 text-center"
                >
                  <p className="hyundai-serif text-2xl font-bold text-[#002c5f]">{s.value}</p>
                  <p className="mt-1 text-xs text-neutral-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
