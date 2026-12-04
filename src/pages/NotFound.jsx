import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <Compass className="mx-auto h-14 w-14 text-brand-500" />
      <h1 className="mt-6 font-display text-4xl font-bold text-slate-900 dark:text-white">Page not found</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400">The page you're looking for doesn't exist. Let's get you back on course.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Button to="/">Back home</Button>
        <Button to="/careers" variant="secondary">Explore careers</Button>
      </div>
      <p className="mt-6 text-xs text-slate-400">
        or visit <Link to="/advisor" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">your AI advisor</Link>
      </p>
    </div>
  );
}
