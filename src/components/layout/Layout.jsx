import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import useTheme from '../../hooks/useTheme';

/** App shell: sticky navbar + page outlet + footer. Scrolls to top on route change. */
export default function Layout() {
  const { theme, toggleTheme, isDark } = useTheme();
  const location = useLocation();

  // scroll to top on route change, or to a #hash target when present
  useEffect(() => {
    const { pathname, hash } = location;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // wait a tick for lazy pages to render, then scroll to the anchor
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      }, 50);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} theme={theme} />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
