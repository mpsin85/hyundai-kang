import { useState } from 'react';
import type { FormEvent } from 'react';
import { PhoneCall, MessageCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { SITE, CONSULT_STEPS } from '@/data/site';

const CAR_OPTIONS = [
  '아반떼',
  '쏘나타',
  '그랜저',
  '싼타페',
  '투싼',
  '팰리세이드',
  '포터2',
  '제네시스 G80',
  '제네시스 GV70',
  '기타',
];

type Status = 'idle' | 'submitting' | 'done' | 'error' | 'unavailable';

export default function ConsultForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState(CAR_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    setErrorMsg('');

    if (!supabase) {
      setErrorMsg('지금은 상담 신청을 저장할 수 없습니다. 아래 전화 또는 카카오톡으로 연락주시면 바로 안내드립니다.');
      setStatus('unavailable');
      return;
    }

    const { error } = await supabase.from('consultation_requests').insert({
      name: name.trim(),
      phone: phone.trim(),
      car_model: carModel,
      message: message.trim() || null,
    });

    if (error) {
      setErrorMsg('전송 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.');
      setStatus('error');
      return;
    }
    setStatus('done');
  }

  const inputClass =
    'w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-neutral-400 focus:border-[#0068a8] focus:ring-2 focus:ring-[#0068a8]/20';

  return (
    <section id="consult" className="bg-[#0b1e33] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#7fc4ee]">CONSULTATION</p>
        <h2 className="hyundai-serif text-2xl font-bold sm:text-4xl">1분이면 충분합니다.</h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">
          방문 없이도 가능합니다. 연락처만 남겨주시면 이번 달 조건 기준으로 정확한 금액을 정리해
          안내드립니다.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_420px]">
          <ol className="space-y-6">
            {CONSULT_STEPS.map((s, i) => (
              <li key={s.step} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#7fc4ee]/50 text-sm font-bold text-[#7fc4ee]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold">{s.step}</h3>
                  <p className="mt-1 text-sm text-white/60">{s.description}</p>
                </div>
              </li>
            ))}
            <li className="mt-10 space-y-3 border-t border-white/10 pt-8">
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 rounded-xl bg-white px-5 py-3.5 font-bold text-[#0b1e33] transition hover:bg-[#7fc4ee]"
              >
                <PhoneCall className="h-5 w-5" />
                {SITE.phone} 바로 전화하기
              </a>
              <a
                href={SITE.kakaoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl bg-[#fee500] px-5 py-3.5 font-bold text-[#181600] transition hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5 fill-[#181600]" />
                카카오톡 채팅 문의하기
              </a>
            </li>
          </ol>

          <div className="rounded-2xl bg-white p-6 text-neutral-900 shadow-xl sm:p-8">
            {status === 'done' ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-14 w-14 text-[#0e7a4a]" />
                <h3 className="mt-5 text-xl font-bold">신청이 접수되었습니다.</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                  이번 달 조건 기준으로 계산 후
                  <br />
                  빠른 시간 내에 연락드리겠습니다.
                </p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setName('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-7 rounded-full border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100"
                >
                  다른 차종으로 추가 신청
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold">상담 신청</h3>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                    성함
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                    연락처
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                    관심 차종
                  </label>
                  <select
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                    className={inputClass}
                  >
                    {CAR_OPTIONS.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                    문의 내용 <span className="font-normal text-neutral-400">(선택)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="예: 12월 말 출고 가능한 그랜저 조건이 궁금합니다."
                    className={`${inputClass} resize-none`}
                  />
                </div>
                {(status === 'error' || status === 'unavailable') && (
                  <p
                    className={`rounded-lg px-4 py-3 text-sm font-medium ${
                      status === 'unavailable'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {errorMsg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#002c5f] py-3.5 font-bold text-white transition hover:bg-[#003a7d] disabled:opacity-60"
                >
                  {status === 'submitting' && <Loader2 className="h-5 w-5 animate-spin" />}
                  상담 신청하기
                </button>
                <p className="text-center text-xs text-neutral-400">
                  입력하신 정보는 상담 목적으로만 사용됩니다.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
