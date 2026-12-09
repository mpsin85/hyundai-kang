import { CarFront, Crown, Mountain, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { POPULAR_CARS } from '@/data/site';

const ICONS: Record<string, LucideIcon> = {
  sedan: CarFront,
  luxury: Crown,
  suv: Mountain,
  truck: Truck,
};

export default function PopularCars() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#0068a8]">LINEUP</p>
        <h2 className="hyundai-serif text-2xl font-bold text-neutral-900 sm:text-4xl">
          지금 상담이 많은 차종
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_CARS.map((car) => {
            const Icon = ICONS[car.icon] ?? CarFront;
            return (
              <a
                key={car.name}
                href="#consult"
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-18px_rgba(0,68,131,0.3)]"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1e33] to-[#12365c]">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      background:
                        'radial-gradient(ellipse 70% 80% at 50% 120%, rgba(127,196,238,0.5), transparent 70%)',
                    }}
                  />
                  <Icon
                    className="h-16 w-16 text-white/85 transition duration-300 group-hover:scale-110"
                    strokeWidth={1.2}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    인기
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-neutral-900">{car.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-neutral-500">{car.tagline}</p>
                  <p className="mt-4 text-xs font-bold text-[#0068a8]">{car.benefit}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
