import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/loadlinkContent';
import { LoadLinkLogo } from './LoadLinkLogo';

interface HeaderProps {
  onRequestQuote: () => void;
}

export function Header({ onRequestQuote }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleQuoteClick = () => {
    setMenuOpen(false);
    onRequestQuote();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A] border-b border-slate-800">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-[52px] md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#top"
          className="inline-flex items-center min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] rounded-[8px]"
          aria-label="LoadLink home"
        >
          <LoadLinkLogo />
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 hover:text-[#10B981] transition-colors duration-150 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] rounded-[4px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-sm font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#0ea572] rounded-[8px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-12 h-12 -mr-2 text-white hover:text-[#10B981] rounded-[8px] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            {menuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-800 bg-[#0F172A] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center min-h-[48px] px-3 text-base font-medium text-slate-100 hover:bg-slate-800/80 hover:text-[#10B981] rounded-[8px] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleQuoteClick}
              className="mt-2 flex items-center justify-center w-full min-h-[48px] px-4 text-base font-semibold text-[#0F172A] bg-[#10B981] hover:bg-[#0ea572] rounded-[8px] transition-colors duration-150 cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
