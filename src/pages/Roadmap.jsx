import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Map, CheckCircle2, Circle, RotateCcw, Sparkles, Flag, CalendarDays } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import ProgressBar from '../components/ui/ProgressBar';
import { CAREERS } from '../data/careers';
import { generateRoadmap, roadmapTaskKeys } from '../services/roadmapService';
import { readJSON, readString, writeJSON, STORAGE_KEYS } from '../services/storage';
import { topRecommendations } from '../services/recommendationService';

export default function Roadmap() {
  const [searchParams, setSearchParams] = useSearchParams();
  const profile = readJSON(STORAGE_KEYS.profile, {}) || {};

  const careerOptions = useMemo(() => {
    const ranked = topRecommendations(profile, CAREERS.length);
    return ranked.map((r) => r.career);
  }, [profile]);

  // chosen career: URL param > stored selection > top recommendation > first
  const initialCareer =
    searchParams.get('career') ||
    readString(STORAGE_KEYS.selectedCareer) ||
    careerOptions[0]?.id ||
    CAREERS[0].id;

  const [careerId, setCareerId] = useState(initialCareer);

  // progress stored per career
  const [allProgress, setAllProgress] = useState(() => readJSON(STORAGE_KEYS.progress, {}) || {});

  const roadmap = useMemo(() => generateRoadmap({ careerId, profile }), [careerId, profile]);
  const taskKeys = useMemo(() => roadmapTaskKeys(roadmap), [roadmap]);
  const progressForCareer = allProgress[careerId] || {};
  const doneCount = taskKeys.filter((k) => progressForCareer[k]).length;
  const percent = taskKeys.length ? Math.round((doneCount / taskKeys.length) * 100) : 0;

  // month-level progress
  function monthDone(m) {
    return m.tasks.filter((t) => progressForCareer[t.key]).length;
  }

  function toggleTask(key) {
    setAllProgress((prev) => {
      const careerProgress = { ...(prev[careerId] || {}) };
      if (careerProgress[key]) delete careerProgress[key];
      else careerProgress[key] = true;
      const next = { ...prev, [careerId]: careerProgress };
      writeJSON(STORAGE_KEYS.progress, next);
      return next;
    });
  }

  function resetProgress() {
    setAllProgress((prev) => {
      const next = { ...prev };
      delete next[careerId];
      writeJSON(STORAGE_KEYS.progress, next);
      return next;
    });
  }

  function chooseCareer(id) {
    setCareerId(id);
    writeJSON(STORAGE_KEYS.selectedCareer, id);
    setSearchParams({ career: id });
  }

  // sync initial career into URL once
  useEffect(() => {
    if (!searchParams.get('career') && careerId) {
      setSearchParams({ career: careerId }, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <SectionHeader
          align="left"
          eyebrow="Personalized Learning Roadmap"
          title="Your 6-month plan"
          subtitle="Step-by-step monthly milestones generated for your target career and profile. Check off tasks as you go — progress saves automatically in your browser."
        />

        {/* career selector */}
        <Card className="mt-6 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="roadmap-career" className="label">Target career</label>
              <select id="roadmap-career" value={careerId} onChange={(e) => chooseCareer(e.target.value)} className="input">
                {careerOptions.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              {profile.name ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Personalized for <span className="font-semibold text-slate-700 dark:text-slate-200">{profile.name}</span>
                  {(profile.technicalSkills || []).length ? ` · ${profile.technicalSkills.length} skills considered` : ''}
                </p>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  <Link to="/profile" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Add your profile</Link> to personalize this plan.
                </p>
              )}
            </div>
          </div>

          {/* overall progress */}
          <div className="mt-5">
            <ProgressBar value={percent} label={`Overall progress · ${doneCount}/${taskKeys.length} tasks`} />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="chip"><CalendarDays className="h-3.5 w-3.5" /> {roadmap.careerTitle}</span>
            <button type="button" onClick={resetProgress} className="btn-ghost !px-3 !py-1.5 text-xs" disabled={doneCount === 0}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset progress
            </button>
          </div>
        </Card>

        {/* monthly plan */}
        <div className="mt-6 space-y-4">
          {roadmap.months.map((m, index) => {
            const mDone = monthDone(m);
            const mTotal = m.tasks.length;
            const mPct = mTotal ? Math.round((mDone / mTotal) * 100) : 0;
            return (
              <motion.div key={m.month} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
                <Card className={`p-5 sm:p-6 ${mPct === 100 ? 'ring-1 ring-emerald-400/50' : ''}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white ${mPct === 100 ? 'bg-emerald-500' : 'bg-gradient-brand'}`}>
                        {mPct === 100 ? <CheckCircle2 className="h-4 w-4" /> : m.month}
                      </span>
                      {m.title}
                    </h3>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{mDone}/{mTotal}</span>
                  </div>

                  {m.goals?.filter(Boolean).length > 0 && (
                    <p className="mt-2 text-sm italic text-slate-500 dark:text-slate-400">{m.goals.filter(Boolean).join(' ')}</p>
                  )}

                  <div className="mt-3">
                    <ProgressBar value={mPct} />
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {m.tasks.map((task) => {
                      const done = Boolean(progressForCareer[task.key]);
                      return (
                        <li key={task.key}>
                          <button
                            type="button"
                            onClick={() => toggleTask(task.key)}
                            aria-pressed={done}
                            className={`flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                              done
                                ? 'border-emerald-300 bg-emerald-50 text-slate-500 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-slate-400'
                                : 'border-slate-200 hover:border-brand-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-brand-800 dark:hover:bg-slate-800/50'
                            }`}
                          >
                            {done ? (
                              <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                            ) : (
                              <Circle className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-300 dark:text-slate-600" />
                            )}
                            <span className={done ? 'line-through decoration-slate-400' : 'text-slate-700 dark:text-slate-200'}>{task.text}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* footer CTAs */}
        <Card className="mt-8 p-6 text-center">
          {percent === 100 ? (
            <>
              <Flag className="mx-auto h-8 w-8 text-emerald-500" />
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">Roadmap complete! 🎉</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">You're ready to apply. Polish your resume and start interview prep.</p>
            </>
          ) : (
            <>
              <Map className="mx-auto h-8 w-8 text-brand-500" />
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">Keep going — small steps compound.</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Stuck on something? Ask your AI mentor, then mark it done.</p>
            </>
          )}
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/advisor" variant="secondary" size="sm"><Sparkles className="h-4 w-4" /> Ask AI mentor</Button>
            <Button to="/job-prep" size="sm">Job & internship prep</Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
