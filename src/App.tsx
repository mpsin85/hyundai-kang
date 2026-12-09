import { useEffect, useState } from 'react';
import { Settings2, X } from 'lucide-react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import KeyBenefits from '@/components/KeyBenefits';
import Conditions from '@/components/Conditions';
import PopularCars from '@/components/PopularCars';
import Trust from '@/components/Trust';
import ConsultForm from '@/components/ConsultForm';
import Footer from '@/components/Footer';
import Admin from '@/components/Admin';

function isAdminPath() {
  return window.location.hash === '#/admin';
}

export default function App() {
  const [admin, setAdmin] = useState(isAdminPath());

  useEffect(() => {
    const onHash = () => setAdmin(isAdminPath());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (admin) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <div className="border-b border-neutral-200 bg-white">
          <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
            <span className="text-sm font-bold text-neutral-900">상담 관리</span>
            <a
              href="#top"
              className="flex items-center gap-1.5 text-sm font-semibold text-neutral-500 hover:text-neutral-900"
            >
              <X className="h-4 w-4" />
              사이트로 돌아가기
            </a>
          </div>
        </div>
        <Admin />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <KeyBenefits />
        <Conditions />
        <PopularCars />
        <Trust />
        <ConsultForm />
      </main>
      <Footer />
      <a
        href="#/admin"
        title="상담 관리"
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-400 shadow-lg transition hover:text-[#002c5f]"
      >
        <Settings2 className="h-5 w-5" />
      </a>
    </div>
  );
}
