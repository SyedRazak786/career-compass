import { Link } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { LogoMark } from '../Logo';

const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { to: '/', label: 'Home' },
      { to: '/careers', label: 'Career Recommendations' },
      { to: '/advisor', label: 'AI Career Advisor' },
      { to: '/roadmap', label: 'Learning Roadmap' },
    ],
  },
  {
    title: 'For Students',
    links: [
      { to: '/profile', label: 'Student Profile' },
      { to: '/job-prep', label: 'Job & Internship Prep' },
      { to: '/motivation', label: 'Daily Motivation' },
      { to: '/roadmap', label: 'Track Progress' },
    ],
  },
  {
    title: 'Getting Started',
    links: [
      { to: '/profile', label: 'Create your profile' },
      { to: '/advisor', label: 'Ask a question' },
      { to: '/careers', label: 'Browse all careers' },
      { to: '/job-prep#checklist', label: 'Job prep checklist' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-9 w-9" />
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Career <span className="text-gradient">Compass</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-600 dark:text-slate-400">
              Your Future, Your Direction. A personal AI career mentor that helps students discover strengths, explore careers, build skills, and prepare for their first job.
            </p>
            <Link
              to="/advisor"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-100 dark:bg-brand-950/60 dark:text-brand-300 dark:hover:bg-brand-950"
            >
              <Sparkles className="h-4 w-4" /> Talk to your AI mentor
            </Link>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link to={link.to} className="text-sm text-slate-600 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Career Compass. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 text-rose-500" fill="currentColor" /> for students. Guidance is informational — no guaranteed jobs, salaries, or career success.
          </p>
        </div>
      </div>
    </footer>
  );
}
