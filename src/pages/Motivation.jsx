import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, RefreshCw, Sparkles } from 'lucide-react';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import { QUOTES, CATEGORIES, quoteOfTheDay } from '../data/motivation';
import CareerIcon from '../components/CareerIcon';

export default function Motivation() {
  const [daily] = useState(() => quoteOfTheDay());
  const [randomQuote, setRandomQuote] = useState(null);

  function shuffleQuote() {
    let next;
    do {
      next = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    } while (next === (randomQuote || daily) && QUOTES.length > 1);
    setRandomQuote(next);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <SectionHeader
          eyebrow="Daily Motivation"
          title="Fuel for your journey"
          subtitle="A little encouragement + practical habits to keep you moving. Come back every day."
        />

        {/* quote of the day */}
        <Card className="mt-8 overflow-hidden p-0">
          <div className="bg-gradient-brand p-8 text-center text-white sm:p-10">
            <Quote className="mx-auto h-9 w-9 opacity-80" />
            <p className="mx-auto mt-4 max-w-2xl font-display text-xl font-semibold leading-snug sm:text-2xl">{randomQuote || daily}</p>
            <p className="mt-3 text-sm text-brand-100">{randomQuote ? 'Random inspiration' : 'Your quote of the day'}</p>
            <button
              type="button"
              onClick={shuffleQuote}
              className="mx-auto mt-5 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/25"
            >
              <RefreshCw className="h-4 w-4" /> Another quote
            </button>
          </div>
        </Card>

        {/* categories */}
        <div className="mt-8 space-y-8">
          {CATEGORIES.map((cat) => (
            <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-xl bg-brand-50 p-2.5 text-brand-600 dark:bg-brand-950/60 dark:text-brand-300">
                  <CareerIcon name={cat.icon} className="h-5 w-5" />
                </span>
                <h2 id={`cat-${cat.id}`} className="font-display text-xl font-bold text-slate-900 dark:text-white">{cat.title}</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item, i) => (
                  <Card key={item.title + i} className="p-5 transition hover:-translate-y-0.5 hover:shadow-glow">
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                      <Sparkles className="h-3.5 w-3.5 flex-shrink-0 text-brand-500" /> {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{item.detail}</p>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
