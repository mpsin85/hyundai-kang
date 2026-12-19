import { BENEFITS } from '@/data/site';

export default function KeyBenefits() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-3 flex items-center gap-3">
          <span className="text-xs font-bold tracking-[0.2em] text-[#0068a8]">KEY BENEFITS</span>
          <span className="rounded-full bg-[#e8f4fb] px-2.5 py-0.5 text-[11px] font-bold text-[#0068a8]">
            12
          </span>
        </div>
        <h2 className="hyundai-serif text-2xl font-bold leading-snug text-neutral-900 sm:text-4xl">
          복잡한 조건은 빼고,
          <br className="sm:hidden" /> 세 가지만 기억하세요.
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-neutral-500">
          이번 달 기간 동안 실제 체감이 큰 혜택만 모았습니다. 상담 시 차종별로 얼마를 아낄 수 있는지
          계산해 드립니다.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className="group rounded-2xl border border-neutral-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#0068a8]/40 hover:shadow-[0_16px_40px_-16px_rgba(0,68,131,0.25)]"
            >
              <span className="hyundai-serif text-4xl font-bold text-neutral-200 transition group-hover:text-[#7fc4ee]">
                0{i + 1}
              </span>
              <h3
                className={`mt-4 text-lg font-bold ${
                  b.title === '60개월 무이자' ? 'text-red-600' : 'text-neutral-900'
                }`}
              >
                {b.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">{b.description}</p>
              <p className="mt-5 inline-block rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
                {b.models}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
