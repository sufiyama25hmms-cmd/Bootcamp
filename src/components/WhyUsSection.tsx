import { WHY_CHOOSE_ITEMS } from '../data/loadlinkContent';
import { RouteLineGraphic } from './RouteLineGraphic';

export function WhyUsSection() {
  return (
    <section id="why-us" className="scroll-mt-16 bg-white py-14 sm:py-20 border-b border-slate-200">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
          Why Choose Us
        </h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.lead}
              className="p-5 sm:p-6 rounded-[8px] bg-white border border-slate-200 shadow-sm"
            >
              <p className="text-base leading-relaxed text-[#0F172A]">
                <span className="font-heading font-semibold text-[#0F172A]">{item.lead}</span>{' '}
                <span className="text-slate-700">{item.body}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <RouteLineGraphic variant="light" />
        </div>
      </div>
    </section>
  );
}
