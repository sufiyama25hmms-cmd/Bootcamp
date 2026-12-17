import { AlertCircle } from 'lucide-react';
import { SERVICE_ITEMS } from '../data/loadlinkContent';

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-16 bg-slate-50 py-14 sm:py-20 border-b border-slate-200">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
          Services and Proposed Pilot Prices
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {SERVICE_ITEMS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between p-6 rounded-[8px] bg-white border border-slate-200 shadow-sm"
            >
              <div>
                <h3 className="font-heading font-semibold text-lg text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-base text-slate-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-slate-100 font-heading font-semibold text-base text-[#0F172A] tabular-nums">
                {item.price}
              </p>
            </article>
          ))}
        </div>

        <div
          role="note"
          className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-[8px] bg-[#F59E0B] text-[#0F172A]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm sm:text-base font-medium leading-relaxed text-[#0F172A]">
              Proposed pilot estimates, not confirmed rates. The fixed fee and percentage fee are alternatives, not both. Who pays the fee, and how much, is disclosed before you confirm. Freight charges are separate.
            </p>
          </div>
        </div>

        <p className="mt-4 p-4 rounded-[8px] bg-white border border-slate-200 text-sm sm:text-base font-medium text-[#0F172A] tabular-nums">
          Illustration only: ₹10,000 freight + ₹400 customer coordination fee = ₹10,400.
        </p>
      </div>
    </section>
  );
}
