interface LoadLinkLogoProps {
  className?: string;
}

export function LoadLinkLogo({ className = '' }: LoadLinkLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <line x1="7" y1="8" x2="21" y2="8" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="5.5" cy="8" r="4" fill="#0F172A" stroke="#10B981" strokeWidth="2.2" />
        <circle cx="22.5" cy="8" r="4" fill="#10B981" stroke="#10B981" strokeWidth="2.2" />
      </svg>
      <span className="font-heading text-base sm:text-lg font-bold tracking-wider text-white">
        LOADLINK
      </span>
    </span>
  );
}
