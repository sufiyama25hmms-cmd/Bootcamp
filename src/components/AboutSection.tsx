import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ABOUT_STEPS } from '../data/loadlinkContent';
import { RouteLineGraphic } from './RouteLineGraphic';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="scroll-mt-16 bg-white py-14 sm:py-20 border-b border-slate-200">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
              About LoadLink
            </h2>

            <p className="mt-4 text-base leading-[1.7] text-slate-700 max-w-[65ch]">
              LoadLink helps businesses coordinate goods transportation by connecting them with independent truck
              owners and transport partners. We help with enquiries, vehicle matching, quotations, booking
              confirmation and delivery follow-ups. LoadLink does not own a truck fleet.
            </p>

            <ol
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              aria-label="How LoadLink works"
            >
              {ABOUT_STEPS.map((step, index) => (
                <li
                  key={step}
                  className="relative flex items-center justify-between sm:flex-col sm:items-start gap-2 p-4 rounded-[8px] border border-slate-200 bg-slate-50"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-[8px] bg-[#10B981] text-[#0F172A] font-heading font-bold text-sm tabular-nums shrink-0">
                      {index + 1}
                    </span>
                    <span className="font-heading font-semibold text-sm text-[#0F172A]">
                      {step}
                    </span>
                  </div>
                  {index < ABOUT_STEPS.length - 1 && (
                    <ChevronRight
                      className="w-4 h-4 text-slate-400 sm:hidden shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[8px] overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
              {!imageError ? (
                <img
                  src="/src/assets/images/indian_goods_transport_corridor_1797517602969.jpg"
                  alt="Unbranded goods vehicle parked safely at a warehouse loading dock along the industrial corridor"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="w-full aspect-[4/3] object-cover block"
                />
              ) : (
                <div className="p-6">
                  <RouteLineGraphic variant="light" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
