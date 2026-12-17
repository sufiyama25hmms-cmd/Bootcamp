import { useState } from 'react';
import { RouteLineGraphic } from './RouteLineGraphic';

interface HeroSectionProps {
  onSelectRoleAndScroll: (role: 'business' | 'truck_owner') => void;
}

export function HeroSection({ onSelectRoleAndScroll }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="bg-[#0F172A] text-white py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h1 className="font-heading font-bold text-[2rem] sm:text-[2.5rem] lg:text-[3rem] leading-[1.15] tracking-tight text-white [text-wrap:balance]">
              Moving Businesses. Connecting Transport.
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-[52ch]">
              One contact for coordinating your business transport in Panvel, Rasayani and Khopoli.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onSelectRoleAndScroll('business')}
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm sm:text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#0ea572] rounded-[8px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request a Transport Quote
              </button>

              <button
                type="button"
                onClick={() => onSelectRoleAndScroll('truck_owner')}
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm sm:text-base font-medium text-white bg-transparent border border-slate-500 hover:border-[#10B981] hover:text-[#10B981] rounded-[8px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                Join Our Transport Partner Network
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="w-full h-full min-h-[220px] sm:min-h-[280px] rounded-[8px] overflow-hidden border border-slate-800 bg-slate-900">
              {!imageError ? (
                <img
                  src="/src/assets/images/indian_warehouse_loading_bay_1797517602901.jpg"
                  alt="Goods being safely loaded onto an unbranded commercial transport vehicle at an Indian warehouse bay"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover aspect-video lg:aspect-auto block"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6">
                  <div className="w-full">
                    <RouteLineGraphic variant="dark" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
