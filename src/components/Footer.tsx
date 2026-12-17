import { LoadLinkLogo } from './LoadLinkLogo';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white border-t border-slate-800 py-8 pb-20 md:pb-8">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <LoadLinkLogo />
        <p className="text-sm font-medium text-slate-200">
          LOADLINK | Moving Businesses. Connecting Transport.
        </p>
      </div>
    </footer>
  );
}
