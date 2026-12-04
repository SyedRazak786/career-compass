import { Link } from 'react-router-dom';

/** Career Compass logo mark + wordmark. */
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cc-logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#cc-logo-grad)" />
      <circle cx="32" cy="32" r="18" fill="none" stroke="white" strokeWidth="3" opacity="0.9" />
      <circle cx="32" cy="32" r="10" fill="none" stroke="white" strokeWidth="3" opacity="0.6" />
      <path d="M32 8 L38 32 L32 26 L26 32 Z" fill="white" />
      <circle cx="32" cy="32" r="3" fill="white" />
    </svg>
  );
}

export default function Logo({ to = '/', className = '', showTagline = false }) {
  return (
    <Link to={to} className={`group flex items-center gap-2.5 ${className}`} aria-label="Career Compass home">
      <LogoMark className="h-9 w-9 transition-transform duration-200 group-hover:rotate-12" />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          Career <span className="text-gradient">Compass</span>
        </span>
        {showTagline && <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Your Future, Your Direction</span>}
      </span>
    </Link>
  );
}
