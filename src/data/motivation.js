/** Daily motivation content. */

export const QUOTES = [
  'The expert in anything was once a beginner.',
  'Small daily progress beats occasional big effort.',
  'You don\'t have to see the whole staircase — just take the first step.',
  'Skills compound. The best time to start was yesterday; the next best time is now.',
  'Confusion means you\'re growing. Struggle means you\'re learning.',
  'Your pace doesn\'t need to match anyone else\'s — just keep moving.',
  'A dream without a plan is just a wish. Today\'s small step is the plan.',
  'It\'s not about being the smartest; it\'s about being consistent.',
  'Every expert was once afraid to begin.',
  'Progress, not perfection.',
  'What you do today shapes who you become tomorrow.',
  'Asking questions is the start of learning, not the end.',
  'The job you\'ll get is built by the person you become while preparing.',
  'Discipline is choosing what you want most over what you want now.',
  'One honest attempt teaches more than ten perfect plans.',
  'Mistakes are data. Read them, learn, move on.',
  'You are capable of more than you think — start, then adjust.',
  'Focus on what you can control: your effort, your learning, your attitude.',
  'Show up. That\'s most of the battle.',
  'Your future is created by what you do today, not what you wish.',
  'Learning is a marathon. Rest days count too.',
  'Comparison steals joy and slows growth. Run your own race.',
  'Be the person who does the work when no one is watching.',
  'Every "no" gets you closer to the right "yes".',
  'Kindness to yourself makes hard things sustainable.',
  'Curiosity beats talent when talent doesn\'t work hard.',
  'Setbacks aren\'t verdicts. They\'re detours.',
  'The compound interest of daily learning is enormous.',
  'You don\'t need motivation every day — you need a system.',
  'Finish what you start; then start something.',
  'Your story is still being written. Write a good chapter today.',
];

export const PRODUCTIVITY_ADVICE = [
  { title: 'Eat the frog', detail: 'Do your hardest/most-avoided task first while your energy is freshest. Everything after it feels easier.' },
  { title: 'Pomodoro blocks', detail: '25 minutes focused + 5 minutes break. After 4 blocks, take a longer 15-minute break. Protect the focus time.' },
  { title: 'One-tasking', detail: 'Multitasking costs ~20% accuracy. Close unrelated tabs; silence notifications during deep work.' },
  { title: 'Two-minute rule', detail: 'If it takes less than two minutes, do it now instead of tracking it.' },
  { title: 'Plan the night before', detail: 'Tomorrow\'s top 3 tasks written down removes morning decision fatigue.' },
  { title: 'Batch similar work', detail: 'Group emails, calls, and admin into one slot instead of letting them interrupt focus.' },
  { title: 'Protect your energy', detail: 'Schedule hard work for your peak hours; use low-energy times for review and admin.' },
  { title: 'End with a win', detail: 'Finish a session with something completed, not something half-done. It primes motivation for next time.' },
];

export const STUDY_TIPS = [
  'Active recall beats re-reading: close the notes and write what you remember.',
  'Spaced repetition: review at increasing intervals (1 day, 3 days, 1 week) instead of cramming.',
  'Teach-back: explain the topic aloud as if teaching a beginner; gaps reveal what to re-study.',
  'Practice problems > rereading solutions. Struggle first, check after.',
  'Interleave topics: mix subjects in a session instead of blocking hours on one.',
  'Write messy notes while learning; rewrite clean summaries afterwards.',
  'Sleep consolidates memory. An early night can outperform an extra study hour.',
  'Turn lectures into 3-5 key questions; answering them later beats highlighting.',
  'Use the Feynman method: simple language, concrete examples, find your shaky spots.',
  'Set a timer; time-boxed sessions are easier to start and finish.',
];

export const CONFIDENCE_BUILDING = [
  'Prepare, don\'t perfect. Confidence grows from readiness, not from having no nerves.',
  'Record yourself answering a question; rewatch once — you\'re better than you think.',
  'Celebrate small wins daily. Keep a "done" list.',
  'Nervous energy can be reframed as excitement. Take two slow breaths before speaking.',
  'Imposter feelings are common in beginners — evidence of growing competence, not lack of it.',
  'Ask questions confidently; curiosity is strength.',
  'Your "not ready yet" feeling will pass — readiness is built, not found.',
  'One finished project says more than ten perfect plans.',
  'Remember: interviewers want you to succeed. They\'re looking for reasons to say yes.',
  'Mistakes in practice are free; they\'re tuition.',
];

export const TIME_MANAGEMENT = [
  'Time-block your week the night before; protect blocks like appointments.',
  'Use a "not-today" list to park ideas without losing them.',
  'The 80/20 rule: most results come from ~20% of efforts. Find your high-leverage tasks.',
  'Say no strategically. Every yes to something optional is a no to something important.',
  'Break big goals into weekly chunks; break weeks into daily 30-minute actions.',
  'Track where your time actually goes for one day; adjust one thing.',
  'Batch low-value tasks; automate or eliminate recurring friction.',
  'Leave slack. An overpacked schedule collapses at the first surprise.',
  'Single next-action list: always know the very next physical step for each goal.',
  'Review weekly (15 min): what worked, what didn\'t, what to change.',
];

export const CATEGORIES = [
  { id: 'productivity', title: 'Productivity Advice', icon: 'Zap', items: PRODUCTIVITY_ADVICE },
  { id: 'study', title: 'Study Tips', icon: 'BookOpen', items: STUDY_TIPS.map((t) => ({ title: t.split(':')[0], detail: t.includes(':') ? t.split(':').slice(1).join(':').trim() : t })) },
  { id: 'confidence', title: 'Confidence Building', icon: 'Heart', items: CONFIDENCE_BUILDING.map((t) => ({ title: t.split('.')[0], detail: t })) },
  { id: 'time', title: 'Time Management', icon: 'Clock', items: TIME_MANAGEMENT.map((t) => ({ title: t.split(/[.:]/)[0], detail: t })) },
];

/** Deterministic quote of the day. */
export function quoteOfTheDay(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);
  return QUOTES[((dayOfYear % QUOTES.length) + QUOTES.length) % QUOTES.length];
}
