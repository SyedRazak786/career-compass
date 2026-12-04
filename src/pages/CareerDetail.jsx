import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Map, Briefcase, GraduationCap, Hammer, MessageSquare, ArrowRight, Sparkles, CheckCircle2, CircleUserRound,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import CareerIcon from '../components/CareerIcon';
import { getCareerById } from '../data/careers';
import { recommendCareers } from '../services/recommendationService';
import { readJSON, writeJSON, STORAGE_KEYS } from '../services/storage';

function SectionCard({ icon: Icon, title, children, id }) {
  return (
    <Card className="p-6" id={id}>
      <h2 className="mb-4 flex items-center gap-2.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
        <span className="rounded-lg bg-brand-50 p-2 text-brand-600 dark:bg-brand-950/60 dark:text-brand-300"><Icon className="h-5 w-5" /></span>
        {title}
      </h2>
      {children}
    </Card>
  );
}

function CheckList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CareerDetail() {
  const { id } = useParams();
  const career = getCareerById(id);
  if (!career) return <Navigate to="/careers" replace />;

  const profile = readJSON(STORAGE_KEYS.profile, {}) || {};
  const rankedEntry = recommendCareers(profile).find((r) => r.career.id === career.id);
  const matchScore = rankedEntry ? rankedEntry.matchScore : 55;
  const match = { reasons: rankedEntry ? rankedEntry.reasons : [], rawScore: rankedEntry ? rankedEntry.rawScore : 0 };

  function goToRoadmap() {
    writeJSON(STORAGE_KEYS.selectedCareer, career.id);
  }

  const hasProfile = Boolean(profile.name || (profile.technicalSkills || []).length || profile.careerGoals);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Link to="/careers" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300">
          <ArrowLeft className="h-4 w-4" /> All careers
        </Link>

        {/* header */}
        <Card className="mt-4 overflow-hidden p-0">
          <div className="bg-gradient-brand p-6 text-white sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <span className="rounded-2xl bg-white/15 p-3 backdrop-blur"><CareerIcon name={career.icon} className="h-8 w-8" /></span>
                <div>
                  <p className="text-sm font-medium text-brand-100">{career.category}</p>
                  <h1 className="font-display text-2xl font-bold sm:text-3xl">{career.title}</h1>
                  <p className="mt-1 text-brand-100">{career.tagline}</p>
                </div>
              </div>
              <Badge className="!bg-white !text-brand-700">{matchScore}% fit</Badge>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-slate-100 p-4 sm:flex-row dark:border-slate-800">
            <Button to={`/roadmap?career=${career.id}`} onClick={goToRoadmap} className="sm:flex-1">
              <Map className="h-4 w-4" /> Build my roadmap
            </Button>
            <Button to={`/advisor`} variant="secondary" className="sm:flex-1">
              <Sparkles className="h-4 w-4" /> Ask AI about this career
            </Button>
          </div>
        </Card>

        {/* personalized match */}
        <Card className="mt-6 p-5">
          <div className="flex items-start gap-3">
            <CircleUserRound className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600 dark:text-brand-400" />
            <div className="text-sm">
              {hasProfile ? (
                <>
                  <p className="font-semibold text-slate-900 dark:text-white">Personalized for your profile</p>
                  {match.reasons.length > 0 ? (
                    <ul className="mt-1 space-y-0.5 text-slate-600 dark:text-slate-400">
                      {match.reasons.map((r) => <li key={r}>• {r}</li>)}
                    </ul>
                  ) : (
                    <p className="mt-1 text-slate-600 dark:text-slate-400">No direct keyword matches yet — but this career is open to most backgrounds. Compare the required skills below with yours.</p>
                  )}
                </>
              ) : (
                <p className="text-slate-600 dark:text-slate-400">
                  <Link to="/profile" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Add your profile</Link> to see how well this career matches your skills and interests.
                </p>
              )}
            </div>
          </div>
        </Card>

        <div className="mt-6 space-y-6">
          {/* description */}
          <SectionCard icon={GraduationCap} title="Career description">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{career.description}</p>
          </SectionCard>

          {/* required skills */}
          <SectionCard icon={CheckCircle2} title="Required skills">
            <CheckList items={career.requiredSkills} />
          </SectionCard>

          {/* learning roadmap */}
          <SectionCard icon={Map} title="Learning roadmap" id="roadmap">
            <ol className="space-y-3">
              {career.learningRoadmap.map((step, i) => (
                <li key={step.phase} className="flex gap-3">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-white">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{step.phase}</p>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-5">
              <Button to={`/roadmap?career=${career.id}`} size="sm" onClick={goToRoadmap}>
                Generate my personalized 6-month plan <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </SectionCard>

          {/* beginner projects */}
          <SectionCard icon={Hammer} title="Beginner-friendly projects">
            <CheckList items={career.beginnerProjects} />
          </SectionCard>

          {/* job opportunities */}
          <SectionCard icon={Briefcase} title="Job opportunities">
            <CheckList items={career.jobOpportunities} />
            <p className="mt-4 text-xs text-slate-400">
              Illustrative roles, not guarantees. Availability varies by location, experience and market.
            </p>
          </SectionCard>

          {/* interview preparation */}
          <SectionCard icon={MessageSquare} title="Interview preparation topics">
            <CheckList items={career.interviewTopics} />
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button to="/job-prep" variant="secondary" size="sm">Full job prep hub <ArrowRight className="h-4 w-4" /></Button>
              <Button to="/advisor" variant="ghost" size="sm"><Sparkles className="h-4 w-4" /> Practice with AI</Button>
            </div>
          </SectionCard>
        </div>
      </motion.div>
    </div>
  );
}

