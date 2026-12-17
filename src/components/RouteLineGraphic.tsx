interface RouteLineGraphicProps {
  variant?: 'dark' | 'light';
}

export function RouteLineGraphic({ variant = 'light' }: RouteLineGraphicProps) {
  const isDark = variant === 'dark';
  const strokeColor = isDark ? '#334155' : '#CBD5E1';
  const nodeFill = isDark ? '#0F172A' : '#FFFFFF';
  const labelColor = isDark ? '#E2E8F0' : '#0F172A';

  return (
    <div
      className={`rounded-[8px] border p-4 sm:p-5 ${
        isDark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-slate-50'
      }`}
    >
      <svg
        viewBox="0 0 540 84"
        className="w-full h-auto block"
        role="img"
        aria-label="Route corridor connecting Panvel, Rasayani and Khopoli"
      >
        <line x1="60" y1="28" x2="480" y2="28" stroke={strokeColor} strokeWidth="2.5" strokeDasharray="6 6" />
        <line x1="60" y1="28" x2="270" y2="28" stroke="#10B981" strokeWidth="2.5" />
        <line x1="270" y1="28" x2="480" y2="28" stroke="#10B981" strokeWidth="2.5" />

        <circle cx="60" cy="28" r="8" fill={nodeFill} stroke="#10B981" strokeWidth="3" />
        <circle cx="270" cy="28" r="8" fill="#10B981" stroke="#10B981" strokeWidth="3" />
        <circle cx="480" cy="28" r="8" fill={nodeFill} stroke="#10B981" strokeWidth="3" />

        <text
          x="60"
          y="62"
          textAnchor="middle"
          fill={labelColor}
          fontFamily="Montserrat, Arial, sans-serif"
          fontSize="14"
          fontWeight="600"
        >
          Panvel
        </text>
        <text
          x="270"
          y="62"
          textAnchor="middle"
          fill={labelColor}
          fontFamily="Montserrat, Arial, sans-serif"
          fontSize="14"
          fontWeight="600"
        >
          Rasayani
        </text>
        <text
          x="480"
          y="62"
          textAnchor="middle"
          fill={labelColor}
          fontFamily="Montserrat, Arial, sans-serif"
          fontSize="14"
          fontWeight="600"
        >
          Khopoli
        </text>
      </svg>
    </div>
  );
}
