import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Compass,
  BrainCircuit,
  Map,
  TrendingUp,
  Target,
  MessagesSquare,
  Rocket,
  BookOpenCheck,
  CalendarCheck,
  Lightbulb,
  Quote,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import HeroIllustration from '../components/HeroIllustration';
import { topRecommendations } from '../services/recommendationService';
import { readJSON, STORAGE_KEYS } from '../services/storage';
import { quoteOfTheDay } from '../data/motivation';
import { aiServiceInfo } from '../services/aiService';
import CareerIcon from '../components/CareerIcon';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const FEATURES = [
  {
    icon: BrainCircuit,
    title: 'AI Career Advisor',
    description: 'Chat with a patient AI mentor. Ask anything — best career, skills, first job, interviews — and get practical, personalized answers.',
    to: '/advisor',
    accent: 'from-brand-500 to-violet-500',
  },
  {
    icon: Compass,
    title: 'Career Recommendations',
    description: '10 in-demand careers matched to your skills, interests and education — each with description, skills, roadmap, projects and interview prep.',
    to: '/careers',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    icon: Map,
    title: 'Personalized Learning Roadmap',
    description: 'A generated 6-month plan — fundamentals → projects → advanced → interviews → applications — with progress tracking saved for you.',
    to: '/roadmap',
    accent: 'from-brand-500 to-cyan-500',
  },
  {
    icon: Target,
    title: 'Know Your Strengths',
    description: 'Build a student profile so every recommendation, answer and plan is tailored to who you are and where you\'re headed.',
    to: '/profile',
    accent: 'from-indigo-500 to-brand-500',
  },
  {
    icon: BookOpenCheck,
    title: 'Job & Internship Prep',
    description: 'Resume guidance, interview questions, coding practice, internship prep, application tips, LinkedIn advice + a checklist.',
    to: '/job-prep',
    accent: 'from-violet-500 to-brand-500',
  },
  {
    icon: Lightbulb,
    title: 'Daily Motivation',
    description: 'Quotes, productivity advice, study tips, confidence building and time-management techniques for a sustainable study habit.',
    to: '/motivation',
    accent: 'from-amber-500 to-orange-500',
  },
];

const STEPS = [
  { icon: GraduationCap, title: '1. Share your profile', description: 'Tell us your education, skills, interests, goals and preferred location. 3 minutes.' },
  { icon: Sparkles, title: '2. Discover your direction', description: 'Get ranked career matches + a personalized AI conversation about your next move.' },
  { icon: Map, title: '3. Follow your roadmap', description: 'A step-by-step monthly plan with projects; track progress as you learn.' },
  { icon: Briefcase, title: '4. Prepare & apply', description: 'Resume, interview, internship and application prep; land your first opportunity.' },
];

const STATS = [
  { value: '10', label: 'Career paths with full details' },
  { value: '6 mo', label: 'Personalized roadmap generated' },
  { value: '24/7', label: 'AI mentor availability' },
  { value: '100%', label: 'Free, offline-capable, no key needed' },
];

const AUDIENCE = [
  { icon: GraduationCap, title: 'High school students', description: 'Explore options before choosing a degree; see what each career really needs.' },
  { icon: BookOpenCheck, title: 'College students', description: 'Turn your coursework into a direction; find internships and first projects.' },
  { icon: Rocket, title: 'Recent graduates', description: 'Prepare for your first job with roadmaps, resume + interview help.' },
  { icon: TrendingUp, title: 'Career switchers', description: 'See adjacent paths and what to learn to move into a new field.' },
];

export default function Home() {
  const profile = readJSON(STORAGE_KEYS.profile, null);
  const suggestions = topRecommendations(profile || {}, 3);
  const hasProfile = Boolean(profile && (profile.name || (profile.technicalSkills || []).length || profile.careerGoals));
  const quote = quoteOfTheDay();
  const aiInfo = aiServiceInfo();

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        {/* background */}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -top-16 right-0 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-20">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-900 dark:bg-brand-950/60 dark:text-brand-300">
                <Sparkles className="h-3.5 w-3.5" /> AI-powered career mentor for students
                {aiInfo.provider === 'remote' ? <span className="rounded-full bg-violet-100 px-2 py-0.5 dark:bg-violet-900">remote AI</span> : null}
              </span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Your Dreams Deserve the <span className="text-gradient">Right Direction.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
              Discover your potential, explore career opportunities, and take the right steps towards your future.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={hasProfile ? '/advisor' : '/profile'} size="lg">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/careers" variant="secondary" size="lg">
                <Compass className="h-4 w-4" /> Explore Careers
              </Button>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Works without an AI API key</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Progress saved locally</span>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <HeroIllustration />
          </motion.div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="border-y border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-extrabold text-gradient">{s.value}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- How it helps ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Career Compass"
          title="Everything a student needs to find a direction"
          subtitle="One platform for self-discovery, exploration, planning and preparation — tuned to your profile."
        />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <motion.div key={f.title} variants={fadeUp}>
              <Link to={f.to} className="group block h-full">
                <Card className="h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                  <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${f.accent} p-3 text-white shadow-md transition-transform duration-300 group-hover:scale-110`}>
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition-all group-hover:gap-2 dark:text-brand-400">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </span>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="bg-white py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="How it works" title="From confusion to a clear plan in 4 steps" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <Card key={s.title} className="relative p-6">
                <s.icon className="mb-3 h-8 w-8 text-brand-600 dark:text-brand-400" />
                <h3 className="font-display font-semibold text-slate-900 dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Who it's for ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Who it's for" title="Built for every student, wherever you are" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map((a) => (
            <Card key={a.title} className="p-6 transition hover:-translate-y-1 hover:shadow-glow">
              <a.icon className="mb-3 h-7 w-7 text-violet-600 dark:text-violet-400" />
              <h3 className="font-display font-semibold text-slate-900 dark:text-white">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ---------------- Suggested careers preview ---------------- */}
      <section className="bg-white py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={hasProfile ? 'Based on your profile' : 'Popular starting points'}
            title={hasProfile ? `Top matches for you, ${profile?.name || ''}`.trim() : 'Explore in-demand careers'}
            subtitle="Real-time matching against your skills, interests, subjects, education and goals — no API key required."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {suggestions.map(({ career, matchScore }) => (
              <Card key={career.id} className="p-6 transition hover:-translate-y-1 hover:shadow-glow">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-xl bg-brand-50 p-2.5 text-brand-600 dark:bg-brand-950/60 dark:text-brand-300">
                    <CareerIcon name={career.icon} />
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">{matchScore}% fit</span>
                </div>
                <h3 className="font-display font-semibold text-slate-900 dark:text-white">{career.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{career.tagline}</p>
                <Link to={`/careers/${career.id}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:gap-2 dark:text-brand-400">
                  View career <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button to="/careers" variant="secondary">See all 10 careers <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>

      {/* ---------------- AI advisor teaser ---------------- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="overflow-hidden bg-gradient-brand p-8 text-white shadow-glow sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-100">AI Career Advisor</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Your personal mentor, available anytime.</h2>
              <p className="mt-3 text-brand-100">
                Ask anything — no question is too small. Answers are personalized to your profile. Practical, honest, encouraging — and never a guarantee of jobs, salaries or success.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button to="/advisor" size="lg" className="!bg-white !text-brand-700 hover:!bg-brand-50">
                  <MessagesSquare className="h-4 w-4" /> Chat with your AI mentor
                </Button>
              </div>
            </div>
            <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
              <div className="flex items-start gap-3">
                <span className="rounded-full bg-white/20 p-2"><Sparkles className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-white">Example</p>
                  <p className="mt-1 text-sm text-brand-50">"Which career is best for me?" → personalized ranked matches + your first steps.</p>
                </div>
              </div>
              <div className="mt-4 flex items-start gap-3">
                <span className="rounded-full bg-white/20 p-2"><CalendarCheck className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-white">Example</p>
                  <p className="mt-1 text-sm text-brand-50">"How can I get my first job?" → a practical, step-by-step playbook for your target role.</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* ---------------- Daily motivation preview ---------------- */}
      <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-6 lg:px-8">
        <Card className="p-8 text-center">
          <Quote className="mx-auto h-8 w-8 text-brand-400" />
          <p className="mt-3 font-display text-xl font-semibold text-slate-900 dark:text-white">{quote}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">— Your quote of the day</p>
          <div className="mt-5">
            <Button to="/motivation" variant="secondary" size="sm">More motivation <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </Card>
      </section>
    </>
  );
}
