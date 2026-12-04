import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Sparkles, Map, X } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import Badge from '../components/ui/Badge';
import CareerIcon from '../components/CareerIcon';
import { CAREERS, CAREER_CATEGORIES } from '../data/careers';
import { recommendCareers } from '../services/recommendationService';
import { readJSON, writeJSON, STORAGE_KEYS } from '../services/storage';

export default function Careers() {
  const profile = readJSON(STORAGE_KEYS.profile, {}) || {};
  const hasProfile = Boolean(
    profile.name || (profile.technicalSkills || []).length || (profile.areasOfInterest || []).length || profile.careerGoals || profile.currentDegree
  );

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortByMatch, setSortByMatch] = useState(true);

  const ranked = useMemo(() => recommendCareers(profile), [profile]);
  const scoreById = useMemo(() => Object.fromEntries(ranked.map((r) => [r.career.id, r.matchScore])), [ranked]);
  const reasonsById = useMemo(() => Object.fromEntries(ranked.map((r) => [r.career.id, r.reasons])), [ranked]);

  const filtered = useMemo(() => {
    let list = [...CAREERS];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((c) =>
        [c.title, c.category, c.tagline, c.description, ...(c.keywords || []), ...(c.requiredSkills || [])].join(' ').toLowerCase().includes(q)
      );
    }
    if (category !== 'All') list = list.filter((c) => c.category === category);
    if (sortByMatch) {
      list.sort((a, b) => (scoreById[b.id] || 0) - (scoreById[a.id] || 0));
    } else {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [query, category, sortByMatch, scoreById]);

  function selectCareer(careerId) {
    writeJSON(STORAGE_KEYS.selectedCareer, careerId);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <SectionHeader
          eyebrow="Career Recommendations"
          title="Find careers that fit you"
          subtitle={
            hasProfile
              ? `Ranked against your profile${profile.name ? `, ${profile.name}` : ''}. Every career includes a roadmap, projects and interview prep.`
              : '10 in-demand careers with descriptions, skills, roadmaps, projects, opportunities and interview topics. Add your profile to see personalized match scores.'
          }
        />

        {!hasProfile && (
          <div className="mx-auto mt-6 max-w-2xl rounded-xl border border-brand-200 bg-brand-50 p-4 text-center text-sm dark:border-brand-900 dark:bg-brand-950/40">
            <Sparkles className="mx-auto mb-2 h-5 w-5 text-brand-600 dark:text-brand-400" />
            <p className="text-slate-700 dark:text-slate-300">Want match scores tuned to you?</p>
            <Link to="/profile" className="mt-2 inline-block font-semibold text-brand-700 hover:underline dark:text-brand-300">Create your student profile →</Link>
          </div>
        )}

        {/* controls */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search careers, skills, keywords…"
              aria-label="Search careers"
              className="input !pl-10"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category" className="input sm:!w-56">
            <option value="All">All categories</option>
            {CAREER_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={sortByMatch ? 'match' : 'alpha'} onChange={(e) => setSortByMatch(e.target.value === 'match')} aria-label="Sort order" className="input sm:!w-48">
            <option value="match">Best match first</option>
            <option value="alpha">A–Z</option>
          </select>
        </div>

        {/* results */}
        {filtered.length === 0 ? (
          <div className="mt-12 text-center text-slate-500 dark:text-slate-400">
            <p className="text-lg font-semibold">No careers match your search.</p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((career, index) => {
              const match = scoreById[career.id] || 0;
              const reasons = reasonsById[career.id] || [];
              return (
                <motion.div key={career.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.03 }}>
                  <Card className="flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <span className="rounded-xl bg-brand-50 p-2.5 text-brand-600 dark:bg-brand-950/60 dark:text-brand-300">
                        <CareerIcon name={career.icon} />
                      </span>
                      <Badge tone={match >= 80 ? 'green' : match >= 60 ? 'brand' : 'slate'}>{match}% fit</Badge>
                    </div>
                    <Badge tone="violet" className="!self-start">{career.category}</Badge>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">{career.title}</h3>
                    <p className="mt-1 text-sm font-medium text-brand-600 dark:text-brand-400">{career.tagline}</p>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{career.description}</p>

                    {hasProfile && reasons.length > 0 && (
                      <p className="mt-3 rounded-lg bg-slate-50 p-2 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">✓ {reasons[0]}</p>
                    )}

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {career.requiredSkills.slice(0, 3).map((s) => (
                        <span key={s} className="chip !text-[11px]">{s.split(' ').slice(0, 3).join(' ')}</span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-col gap-2 pt-5">
                      <Link
                        to={`/careers/${career.id}`}
                        className="btn-primary w-full"
                        onClick={() => selectCareer(career.id)}
                      >
                        View career <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/roadmap?career=${career.id}`}
                        className="btn-secondary w-full"
                        onClick={() => selectCareer(career.id)}
                      >
                        <Map className="h-4 w-4" /> See roadmap
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}

        <p className="mt-10 text-center text-xs text-slate-400">
          Match scores are computed locally from your profile — no AI API key required, and no data leaves your browser. Guidance is informational; no guaranteed jobs, salaries or success.
        </p>
      </motion.div>
    </div>
  );
}
