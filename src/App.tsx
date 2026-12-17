import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import type { UserRole } from './data/loadlinkContent';

export default function App() {
  const [role, setRole] = useState<UserRole>('business');
  const [hideBottomCta, setHideBottomCta] = useState(false);

  const scrollToContact = useCallback((nextRole: UserRole) => {
    setRole(nextRole);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHideBottomCta(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Header onRequestQuote={() => scrollToContact('business')} />

      <main className="flex-1">
        <HeroSection onSelectRoleAndScroll={scrollToContact} />
        <AboutSection />
        <ServicesSection />
        <WhyUsSection />
        <FeedbackSection />
        <FaqSection />
        <ContactSection role={role} onRoleChange={setRole} />
      </main>

      <Footer />

      {!hideBottomCta && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0F172A] border-t border-slate-800 px-4 py-1.5">
          <button
            type="button"
            onClick={() => scrollToContact('business')}
            className="w-full min-h-[48px] flex items-center justify-center px-4 text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#0ea572] rounded-[8px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request a Transport Quote
          </button>
        </div>
      )}
    </div>
  );
}
