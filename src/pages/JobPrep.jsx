import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Linkedin, FileText, Code2, GraduationCap, Send, MessageSquare, CheckSquare, ListChecks, Briefcase } from 'lucide-react';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import ProgressBar from '../components/ui/ProgressBar';
import {
  RESUME_GUIDANCE,
  INTERVIEW_QUESTIONS,
  CODING_PRACTICE,
  INTERNSHIP_PREP,
  JOB_APPLICATION_TIPS,
  LINKEDIN_TIPS,
  JOB_PREP_CHECKLIST,
} from '../data/jobPrep';
import { readJSON, writeJSON, STORAGE_KEYS } from '../services/storage';

function TipList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Collapsible({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:text-white dark:hover:bg-slate-800/50"
      >
        {title}
        <span className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
      </button>
      {open && <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-800">{children}</div>}
    </div>
  );
}

function Section({ icon: Icon, title, subtitle, children, id }) {
  return (
    <Card className="p-6" id={id}>
      <h2 className="mb-1 flex items-center gap-2.5 font-display text-xl font-semibold text-slate-900 dark:text-white">
        <span className="rounded-lg bg-brand-50 p-2 text-brand-600 dark:bg-brand-950/60 dark:text-brand-300"><Icon className="h-5 w-5" /></span>
        {title}
      </h2>
      {subtitle && <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
      <div className={subtitle ? '' : 'mt-4'}>{children}</div>
    </Card>
  );
}

export default function JobPrep() {
  const [checked, setChecked] = useState(() => readJSON(STORAGE_KEYS.jobPrepChecklist, {}) || {});

  const doneCount = JOB_PREP_CHECKLIST.filter((c) => checked[c.id]).length;
  const percent = Math.round((doneCount / JOB_PREP_CHECKLIST.length) * 100);

  function toggle(id) {
    setChecked((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      writeJSON(STORAGE_KEYS.jobPrepChecklist, next);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <SectionHeader
          eyebrow="Job & Internship Preparation"
          title="Prepared students get chances"
          subtitle="Resume, interviews, coding practice, internships, applications and LinkedIn — a complete prep hub. Practical and honest; no guaranteed offers."
        />

        {/* quick nav */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
          {[
            ['#resume', 'Resume'], ['#interview', 'Interviews'], ['#coding', 'Coding'], ['#internship', 'Internships'], ['#apply', 'Apply'], ['#linkedin', 'LinkedIn'], ['#checklist', 'Checklist'],
          ].map(([href, label]) => (
            <a key={href} href={href} className="chip hover:border-brand-400 hover:text-brand-600 dark:hover:border-brand-500 dark:hover:text-brand-300">{label}</a>
          ))}
        </div>

        <div className="mt-8 space-y-6">
          {/* Resume */}
          <Section icon={FileText} id="resume" title={RESUME_GUIDANCE.title} subtitle={RESUME_GUIDANCE.intro}>
            <div className="space-y-2">
              {RESUME_GUIDANCE.sections.map((s) => (
                <Collapsible key={s.title} title={s.title}>
                  <TipList items={s.points} />
                </Collapsible>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Golden rules</p>
              <TipList items={RESUME_GUIDANCE.tips} />
            </div>
          </Section>

          {/* Interview questions */}
          <Section icon={MessageSquare} id="interview" title="Interview Questions" subtitle="Practice out loud. Answer honestly; structure with STAR.">
            {/* STAR */}
            <div className="mb-4 rounded-xl border border-brand-200 bg-brand-50/60 p-4 dark:border-brand-900 dark:bg-brand-950/30">
              <p className="mb-2 text-sm font-semibold text-brand-800 dark:text-brand-200">{INTERVIEW_QUESTIONS.star_method.title}</p>
              <div className="grid gap-2 sm:grid-cols-4">
                {INTERVIEW_QUESTIONS.star_method.steps.map((s) => (
                  <div key={s.letter} className="rounded-lg bg-white p-3 dark:bg-slate-900">
                    <p className="text-lg font-extrabold text-brand-600 dark:text-brand-400">{s.letter}</p>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">{s.name}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Collapsible title={`Behavioral questions (${INTERVIEW_QUESTIONS.behavioral.length})`} defaultOpen>
                <TipList items={INTERVIEW_QUESTIONS.behavioral} />
              </Collapsible>
              <Collapsible title={`General technical questions (${INTERVIEW_QUESTIONS.technical_general.length})`}>
                <TipList items={INTERVIEW_QUESTIONS.technical_general} />
              </Collapsible>
            </div>
          </Section>

          {/* Coding practice */}
          <Section icon={Code2} id="coding" title={CODING_PRACTICE.title} subtitle={CODING_PRACTICE.intro}>
            <div className="space-y-3">
              {CODING_PRACTICE.stages.map((s) => (
                <div key={s.stage} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{s.stage}</p>
                  <div className="mt-2"><TipList items={s.items} /></div>
                </div>
              ))}
            </div>
            <div className="mt-4"><TipList items={CODING_PRACTICE.advice} /></div>
          </Section>

          {/* Internship */}
          <Section icon={GraduationCap} id="internship" title={INTERNSHIP_PREP.title}>
            <TipList items={INTERNSHIP_PREP.steps} />
            <div className="mt-4 rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-300">If you can't land one immediately</p>
              <TipList items={INTERNSHIP_PREP.fallbacks} />
            </div>
          </Section>

          {/* Application tips */}
          <Section icon={Send} id="apply" title="Job Application Tips">
            <TipList items={JOB_APPLICATION_TIPS} />
          </Section>

          {/* LinkedIn */}
          <Section icon={Linkedin} id="linkedin" title="LinkedIn Profile Improvement Tips">
            <TipList items={LINKEDIN_TIPS} />
          </Section>

          {/* Checklist */}
          <Section icon={ListChecks} id="checklist" title="Job-Ready Checklist" subtitle="Track your progress — saved in your browser.">
            <ProgressBar value={percent} label={`${doneCount}/${JOB_PREP_CHECKLIST.length} ready`} className="mb-4" />
            <ul className="space-y-1.5">
              {JOB_PREP_CHECKLIST.map((item) => {
                const isDone = Boolean(checked[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-pressed={isDone}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                        isDone
                          ? 'border-emerald-300 bg-emerald-50 text-slate-500 dark:border-emerald-900 dark:bg-emerald-950/30'
                          : 'border-slate-200 hover:border-brand-300 dark:border-slate-800 dark:hover:border-brand-800'
                      }`}
                    >
                      <CheckSquare className={`h-5 w-5 flex-shrink-0 ${isDone ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`} />
                      <span className={isDone ? 'line-through decoration-slate-400' : 'text-slate-700 dark:text-slate-200'}>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Section>

          {/* CTA */}
          <Card className="p-6 text-center">
            <Briefcase className="mx-auto h-8 w-8 text-brand-500" />
            <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">Want role-specific interview topics?</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Every career page lists its own interview preparation topics.</p>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/careers" className="btn-primary">Browse careers</Link>
              <Link to="/advisor" className="btn-secondary"><MessageSquare className="h-4 w-4" /> Practice with AI mentor</Link>
            </div>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
