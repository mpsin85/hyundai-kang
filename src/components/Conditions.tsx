import { CalendarDays, ArrowRight } from 'lucide-react';
import { CONDITIONS } from '@/data/site';

function highlightInterestFree(condition: string) {
  return condition.split(/(무이자)/g).map((part: string, index: number) =>
    part === '무이자' ? (
      <span key={`${part}-${index}`} className="font-bold text-red-600">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default function Conditions() {
  return (
    <section id="conditions" className="bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#0068a8]">DECEMBER</p>
            <h2 className="hyundai-serif text-2xl font-bold text-neutral-900 sm:text-4xl">
              차종별 판매조건
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-700">
            <CalendarDays className="h-4 w-4 text-[#0068a8]" />
            12월 출고 기준
          </div>
        </div>
        <div className="mt-10 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50/80 text-xs uppercase tracking-wider text-neutral-500">
                <th className="px-5 py-4 font-semibold sm:px-7">차종</th>
                <th className="px-5 py-4 font-semibold sm:px-7">이달 판매조건</th>
              </tr>
            </thead>
            <tbody>
              {CONDITIONS.map((c) => (
                <tr
                  key={c.model}
                  className="group border-b border-neutral-100 transition last:border-0 hover:bg-[#f2f8fc]"
                >
                  <td className="px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-2.5">
                      <span className="font-bold text-neutral-900">{c.model}</span>
                      <span className="hidden rounded-full border border-neutral-200 px-2 py-0.5 text-[11px] font-medium text-neutral-500 sm:inline-block">
                        {c.badge}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-5 text-sm text-neutral-600 sm:px-7">
                    {highlightInterestFree(c.condition)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href="#consult"
          className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0068a8] hover:underline"
        >
          내 차 조건 계산해 보기
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
