/**
 * Hand-crafted modern hero illustration (no external assets).
 * Floating cards + compass motif + gradient glow.
 */
export default function HeroIllustration({ className = '' }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      {/* glow */}
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-500/20 via-violet-500/20 to-transparent blur-2xl" />

      <svg viewBox="0 0 520 460" className="relative w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hero-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6366f1" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="hero-grad-soft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#818cf8" stopOpacity="0.25" />
            <stop offset="1" stopColor="#c4b5fd" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* big card */}
        <g className="animate-float">
          <rect x="90" y="70" width="300" height="320" rx="24" fill="white" stroke="#e2e8f0" className="dark:fill-slate-900 dark:stroke-slate-700" />
          <rect x="90" y="70" width="300" height="64" rx="24" fill="url(#hero-grad)" />
          <rect x="90" y="110" width="300" height="24" fill="url(#hero-grad)" />
          <circle cx="130" cy="102" r="14" fill="white" fillOpacity="0.9" />
          <path d="M124 102 l4 4 l8 -9" stroke="#6366f1" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="152" y="95" width="110" height="9" rx="4.5" fill="white" fillOpacity="0.9" />
          <rect x="152" y="110" width="70" height="7" rx="3.5" fill="white" fillOpacity="0.6" />

          {/* progress rows */}
          <g>
            <rect x="116" y="168" width="120" height="10" rx="5" fill="#e2e8f0" className="dark:fill-slate-800" />
            <rect x="116" y="168" width="86" height="10" rx="5" fill="url(#hero-grad)" />
            <rect x="116" y="196" width="190" height="10" rx="5" fill="#e2e8f0" className="dark:fill-slate-800" />
            <rect x="116" y="196" width="150" height="10" rx="5" fill="#c4b5fd" />
            <rect x="116" y="224" width="190" height="10" rx="5" fill="#e2e8f0" className="dark:fill-slate-800" />
            <rect x="116" y="224" width="110" height="10" rx="5" fill="#c4b5fd" />
          </g>

          {/* chart bars */}
          <g>
            <rect x="116" y="296" width="30" height="56" rx="6" fill="url(#hero-grad-soft)" stroke="#a5b4fc" />
            <rect x="158" y="272" width="30" height="80" rx="6" fill="url(#hero-grad-soft)" stroke="#a5b4fc" />
            <rect x="200" y="256" width="30" height="96" rx="6" fill="url(#hero-grad)" />
            <rect x="242" y="284" width="30" height="68" rx="6" fill="url(#hero-grad-soft)" stroke="#a5b4fc" />
          </g>
        </g>

        {/* floating chip 1: career */}
        <g className="animate-float" style={{ animationDelay: '0.8s' }}>
          <rect x="320" y="120" width="150" height="58" rx="14" fill="white" stroke="#e2e8f0" className="dark:fill-slate-900 dark:stroke-slate-700" />
          <circle cx="348" cy="149" r="14" fill="url(#hero-grad)" />
          <path d="M342 149 h12 M348 143 v12" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <rect x="370" y="142" width="78" height="8" rx="4" fill="#94a3b8" />
          <rect x="370" y="156" width="52" height="7" rx="3.5" fill="#cbd5e1" className="dark:fill-slate-700" />
        </g>

        {/* floating chip 2: roadmap */}
        <g className="animate-float" style={{ animationDelay: '1.6s' }}>
          <rect x="30" y="300" width="150" height="58" rx="14" fill="white" stroke="#e2e8f0" className="dark:fill-slate-900 dark:stroke-slate-700" />
          <circle cx="58" cy="329" r="14" fill="#a855f7" />
          <path d="M52 333 l4 4 l8 -9" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="80" y="322" width="78" height="8" rx="4" fill="#94a3b8" />
          <rect x="80" y="336" width="52" height="7" rx="3.5" fill="#cbd5e1" className="dark:fill-slate-700" />
        </g>

        {/* compass rose */}
        <g className="animate-float" style={{ animationDelay: '1.1s' }}>
          <circle cx="430" cy="330" r="52" fill="white" stroke="#e2e8f0" className="dark:fill-slate-900 dark:stroke-slate-700" />
          <circle cx="430" cy="330" r="40" fill="none" stroke="#c7d2fe" strokeWidth="2" />
          <path d="M430 298 L438 330 L430 322 L422 330 Z" fill="url(#hero-grad)" />
          <path d="M430 362 L422 330 L430 338 L438 330 Z" fill="#c7d2fe" />
          <circle cx="430" cy="330" r="4" fill="#4f46e5" />
          <text x="430" y="292" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366f1">N</text>
        </g>

        {/* sparkles */}
        <circle cx="470" cy="90" r="5" fill="#a855f7" opacity="0.7" />
        <circle cx="60" cy="180" r="4" fill="#6366f1" opacity="0.6" />
        <circle cx="500" cy="230" r="4" fill="#818cf8" opacity="0.6" />
        <path d="M120 60 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="#a855f7" opacity="0.7" />
      </svg>
    </div>
  );
}
