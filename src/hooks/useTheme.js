import { useEffect, useState } from 'react';
import { readString, writeString, STORAGE_KEYS } from '../services/storage';

function systemPrefersDark() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Light/dark theme hook. Persists choice; defaults to system preference.
 */
export default function useTheme() {
  const [theme, setThemeState] = useState(() => {
    const saved = readString(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
    return systemPrefersDark() ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    writeString(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const setTheme = (next) => setThemeState(next === 'dark' ? 'dark' : 'light');
  const toggleTheme = () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark'));

  return { theme, setTheme, toggleTheme, isDark: theme === 'dark' };
}
