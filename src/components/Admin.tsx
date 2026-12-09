import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Loader2, Lock, LogOut, PhoneCall, MessageSquareText, Inbox, Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { ConsultationRequest } from '@/lib/supabase';

export default function Admin() {
  const [checking, setChecking] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState('kang@dealer.local');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [requests, setRequests] = useState<ConsultationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'new'>('all');

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSignedIn(!!data.session);
      setChecking(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!signedIn) return;
    loadRequests();
  }, [signedIn]);

  async function loadRequests() {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('consultation_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) setRequests(data);
    setLoading(false);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (!supabase) {
      setLoginError('지금은 로그인할 수 없습니다. 잠시 후 다시 시도해 주세요.');
      return;
    }
    setLoggingIn(true);
    setLoginError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError('이메일 또는 비밀번호가 올바르지 않습니다.');
    setLoggingIn(false);
  }

  async function handleLogout() {
    if (supabase) await supabase.auth.signOut();
    setRequests([]);
    setSignedIn(false);
  }

  async function markDone(id: string, current: string) {
    if (!supabase) return;
    const next = current === 'done' ? 'new' : 'done';
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: next } : r)));
    await supabase.from('consultation_requests').update({ status: next }).eq('id', id);
  }

  const inputClass =
    'w-full rounded-xl border border-neutral-300 px-4 py-3 text-[15px] outline-none transition focus:border-[#0068a8] focus:ring-2 focus:ring-[#0068a8]/20';

  if (!supabase) {
    return (
      <div className="mx-auto flex max-w-md flex-col px-4 py-24">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8">
          <h1 className="text-xl font-bold text-amber-900">데이터베이스 연결 대기 중</h1>
          <p className="mt-2.5 text-sm leading-relaxed text-amber-800">
            상담 신청 저장 기능이 아직 연결되지 않았습니다. 연결이 완료되면 이 화면에서 신청 목록을
            확인할 수 있습니다.
          </p>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-neutral-400">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!signedIn) {
    return (
      <div className="mx-auto flex max-w-md flex-col px-4 py-24">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#002c5f]">
            <Lock className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-neutral-900">상담 신청 관리</h1>
          <p className="mt-1.5 text-sm text-neutral-500">
            로그인 후 상담 신청 목록을 확인할 수 있습니다.
          </p>
          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="이메일"
              className={inputClass}
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호"
              className={inputClass}
            />
            {loginError && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              disabled={loggingIn}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#002c5f] py-3.5 font-bold text-white transition hover:bg-[#003a7d] disabled:opacity-60"
            >
              {loggingIn && <Loader2 className="h-5 w-5 animate-spin" />}
              로그인
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filtered = filter === 'new' ? requests.filter((r) => r.status !== 'done') : requests;

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">상담 신청 목록</h1>
          <p className="mt-1 text-sm text-neutral-500">
            신청 {requests.length}건 · 미처리 {requests.filter((r) => r.status !== 'done').length}건
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadRequests}
            className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100"
          >
            새로고침
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100"
          >
            <LogOut className="h-4 w-4" />
            로그아웃
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        {(
          [
            ['all', '전체'],
            ['new', '미처리'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === key
                ? 'bg-[#002c5f] text-white'
                : 'border border-neutral-300 text-neutral-600 hover:bg-neutral-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {loading ? (
          <div className="flex justify-center py-20 text-neutral-400">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-neutral-300 py-20 text-neutral-400">
            <Inbox className="h-10 w-10" />
            <p className="mt-3 text-sm">아직 상담 신청이 없습니다.</p>
          </div>
        ) : (
          filtered.map((r) => (
            <div
              key={r.id}
              className={`rounded-2xl border bg-white p-5 transition ${
                r.status === 'done' ? 'border-neutral-200 opacity-60' : 'border-neutral-200'
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-bold text-neutral-900">{r.name}</span>
                <a
                  href={`tel:${r.phone.replace(/[^0-9]/g, '')}`}
                  className="font-semibold text-[#0068a8] hover:underline"
                >
                  {r.phone}
                </a>
                <span className="rounded-full bg-[#e8f4fb] px-2.5 py-0.5 text-xs font-bold text-[#0068a8]">
                  {r.car_model}
                </span>
                {r.status === 'done' ? (
                  <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-semibold text-neutral-500">
                    처리완료
                  </span>
                ) : (
                  <span className="rounded-full bg-[#e6f4ec] px-2.5 py-0.5 text-xs font-bold text-[#0e7a4a]">
                    신규
                  </span>
                )}
                <span className="ml-auto text-xs text-neutral-400">
                  {new Date(r.created_at).toLocaleString('ko-KR', {
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
              {r.message && <p className="mt-2.5 text-sm text-neutral-600">{r.message}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`tel:${r.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center gap-1.5 rounded-full bg-[#002c5f] px-3.5 py-1.5 text-xs font-bold text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  전화
                </a>
                <a
                  href={`sms:${r.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-semibold text-neutral-700"
                >
                  <MessageSquareText className="h-3.5 w-3.5" />
                  문자
                </a>
                <button
                  onClick={() => markDone(r.id, r.status)}
                  className="ml-auto flex items-center gap-1.5 rounded-full border border-neutral-300 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100"
                >
                  <Check className="h-3.5 w-3.5" />
                  {r.status === 'done' ? '미처리로 표시' : '처리완료 표시'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
