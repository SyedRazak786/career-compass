/**
 * Modular AI service layer.
 * ---------------------------------------------------------------------------
 * The UI never talks to an AI provider directly. It calls `askCareerAdvisor`.
 *
 * Providers:
 *  - "mock"   (default): built-in rule-based mentor. No API key needed; the
 *             app works 100% offline. Responses are generated from a local
 *             knowledge base + the student's profile.
 *  - "remote": POSTs to YOUR OWN backend proxy (VITE_AI_API_URL), e.g.
 *             http://localhost:8787/api/ai/chat. The proxy holds the real
 *             provider key server-side.
 *
 * SECURITY: never put a raw provider secret (OpenAI/Anthropic/Gemini key) in
 * this repo or in any VITE_* env var — VITE_* values are shipped to browsers.
 * ---------------------------------------------------------------------------
 */

import { topRecommendations, toList } from './recommendationService.js';
import { generateRoadmap } from './roadmapService.js';

export const AI_PROVIDER = (import.meta.env?.VITE_AI_PROVIDER || 'mock').toLowerCase();
export const AI_API_URL = import.meta.env?.VITE_AI_API_URL || '';
export const AI_MODEL = import.meta.env?.VITE_AI_MODEL || 'career-compass-1';

export const NO_GUARANTEE_NOTE =
  "I can't guarantee jobs, salaries or career success — outcomes depend on your work, the market, and opportunities available to you. Think of me as a mentor to help you make informed choices.";

// ---------------------------------------------------------------------------
// Profile personalization helpers
// ---------------------------------------------------------------------------

function profileSnapshot(profile = {}) {
  const name = profile.name ? String(profile.name).trim() : '';
  const skills = toList(profile.technicalSkills);
  const interests = toList(profile.areasOfInterest);
  const subjects = toList(profile.favouriteSubjects);
  const goals = profile.careerGoals ? String(profile.careerGoals).trim() : '';
  const degree = profile.currentDegree ? String(profile.currentDegree).trim() : '';
  const education = profile.education ? String(profile.education).trim() : '';
  const graduationYear = profile.graduationYear ? String(profile.graduationYear).trim() : '';
  const location = profile.preferredJobLocation ? String(profile.preferredJobLocation).trim() : '';
  const age = profile.age ? String(profile.age).trim() : '';

  const lines = [];
  if (name) lines.push(`- Name: ${name}`);
  if (age) lines.push(`- Age: ${age}`);
  if (education) lines.push(`- Education qualification: ${education}`);
  if (degree) lines.push(`- Current degree/course: ${degree}`);
  if (graduationYear) lines.push(`- Graduation year: ${graduationYear}`);
  if (skills.length) lines.push(`- Technical skills: ${skills.join(', ')}`);
  if (interests.length) lines.push(`- Areas of interest: ${interests.join(', ')}`);
  if (subjects.length) lines.push(`- Favourite subjects: ${subjects.join(', ')}`);
  if (goals) lines.push(`- Career goals: ${goals}`);
  if (location) lines.push(`- Preferred job location: ${location}`);

  return {
    name,
    skills,
    interests,
    subjects,
    goals,
    degree,
    education,
    graduationYear,
    location,
    hasProfile: lines.length > 0,
    text: lines.join('\n'),
  };
}

function greet(p) {
  return p.name ? `${p.name}, ` : '';
}

// ---------------------------------------------------------------------------
// Mock mentor — intent detection + practical, personalized answers
// ---------------------------------------------------------------------------

const INTENTS = [
  { id: 'best-career', patterns: [/which career/i, /best (career|job|role|field)/i, /what (career|job|role|field)/i, /career (for me|fit)/i, /suitable career/i, /what should i (become|study|pursue)/i, /career path/i] },
  { id: 'skills', patterns: [/what skills/i, /skills (should|to|do i)/i, /learn (next|first)/i, /improve my skills/i, /skill gap/i, /what (should|do) i learn/i] },
  { id: 'first-job', patterns: [/first job/i, /get (a|my first) job/i, /entry.?level/i, /how (can|do) i get hired/i, /no experience/i, /freshers?/i, /break into/i] },
  { id: 'language', patterns: [/which (programming )?language/i, /what (programming )?language/i, /language should i learn/i, /learn (python|javascript|java|c\+\+)/i, /programming language/i] },
  { id: 'interview', patterns: [/interview/i, /prepare for (an )?interview/i, /mock interview/i] },
  { id: 'communication', patterns: [/communication skills/i, /improve my (communication|speaking|presenting|writing)/i, /public speaking/i, /confidence/i] },
  { id: 'after-graduation', patterns: [/after graduation/i, /what should i do after/i, /next steps after/i, /graduat/i, /when i finish/i] },
  { id: 'roadmap', patterns: [/roadmap/i, /learning plan/i, /study plan/i, /6.?month/i, /month by month/i, /how long/i] },
  { id: 'resume', patterns: [/resume/i, /\bcv\b/i, /linkedin/i, /portfolio/i] },
  { id: 'salary', patterns: [/salary/i, /pay\b/i, /money/i, /how much/i, /guarantee/i, /job offer guarantee/i] },
  { id: 'internship', patterns: [/internship/i, /intern\b/i] },
  { id: 'coding-practice', patterns: [/coding practice/i, /where (can|do) i practice/i, /leetcode/i, /practice coding/i, /hackerrank/i] },
  { id: 'motivation', patterns: [/motivat/i, /stuck/i, /give up/i, /confused/i, /overwhelmed/i, /burnout/i] },
];

function detectIntent(question) {
  for (const intent of INTENTS) {
    if (intent.patterns.some((re) => re.test(question))) return intent.id;
  }
  return 'general';
}

function personalizationBlock(p) {
  if (!p.hasProfile) {
    return 'Tip: fill in your Student Profile (skills, interests, education, goals, location) and I can tailor this advice to you specifically.';
  }
  const bits = [];
  if (p.skills.length) bits.push(`your skills (${p.skills.slice(0, 4).join(', ')})`);
  if (p.interests.length) bits.push(`your interests (${p.interests.slice(0, 3).join(', ')})`);
  if (p.degree || p.education) bits.push(`your background (${[p.education, p.degree].filter(Boolean).join(', ')})`);
  if (p.goals) bits.push(`your goal "${p.goals.slice(0, 80)}"`);
  if (p.location) bits.push(`your preferred location (${p.location})`);
  return `I've considered ${bits.join('; ')} in this answer.`;
}

function answerForIntent(intent, question, profile) {
  const p = profileSnapshot(profile);
  const top = topRecommendations(profile, 3);
  const topNames = top.map((t) => t.career.title);

  switch (intent) {
    case 'best-career': {
      const lines = top.map(
        (t, i) => `${i + 1}. **${t.career.title}** (~${t.matchScore}% fit) — ${t.career.tagline}${t.reasons[0] ? ` _(${t.reasons[0]})_` : ''}`
      );
      return [
        `${greet(p)}Based on your profile, my top matches are:`,
        '',
        ...lines,
        '',
        p.skills.length || p.interests.length
          ? `These fit your ${p.skills.length ? 'skills' : 'interests'} best. Compare them on the Careers page — read the roadmap and projects, then pick ONE to start. You can change direction later; most people do.`
          : `These are strong starting points. Add your skills/interests in your profile and I can rank them more precisely.`,
        '',
        `**What to do next:** pick one, follow its 6-month roadmap, and build 2-3 small projects to test your interest. A short real trial beats a long debate.`,
      ].join('\n');
    }

    case 'skills': {
      const primary = top[0];
      const missing = (primary?.career.requiredSkills || []).filter(
        (req) => !p.skills.some((s) => req.toLowerCase().includes(s) || s.includes(req.toLowerCase().split(' ')[0]))
      );
      return [
        `${greet(p)}Focus on a short list, not everything at once.`,
        '',
        p.skills.length ? `**You already have:** ${p.skills.join(', ')}. Keep these sharp.` : '**Start with fundamentals** in one area.',
        '',
        primary
          ? `**For ${primary.career.title}, prioritize next:**\n${missing.slice(0, 5).map((m) => `- ${m}`).join('\n') || (primary.career.requiredSkills || []).slice(0, 5).map((m) => `- ${m}`).join('\n')}`
          : '- Pick a target role first, then learn its top 3 required skills.',
        '',
        `**General advice:** learn one thing deeply enough to build with it, prove it with a project, then move to the next. Pair every new skill with something you ship.`,
        '',
        `Personalization note: ${personalizationBlock(p)}`,
      ].join('\n');
    }

    case 'first-job': {
      const target = topNames[0] || 'your target role';
      const loc = p.location ? ` in ${p.location}` : '';
      return [
        `${greet(p)}You don't need a perfect resume to start. Here's a practical playbook for landing your first job or internship as a ${target}${loc}:`,
        '',
        '1. **Build proof.** 2-3 solid projects with clean READMEs + a live demo beat an empty resume. Pin the best on GitHub / your portfolio.',
        '2. **Target internships & junior roles.** Apply to roles that say "no experience required", campus programs, and entry-level listings. Volume + quality together work.',
        '3. **Tailor applications.** Match keywords from the job description honestly; write a 3-line cover note explaining why you fit THIS role.',
        '4. **Use your network.** Message alumni, professors, meetups, Discord/Slack communities. A short polite intro + your project link converts well.',
        '5. **Practice interviews.** Redo common questions aloud; prepare 2 STAR stories from your projects; ask good questions at the end.',
        '6. **Follow up politely** 5-7 days after applying.',
        '',
        p.graduationYear ? `Since you graduate in ${p.graduationYear}, start applying 3-6 months early.` : 'Start applying while you still have time to learn in parallel.',
        '',
        NO_GUARANTEE_NOTE,
      ].join('\n');
    }

    case 'language': {
      const interests = p.interests.join(' ').toLowerCase();
      const degree = p.degree.toLowerCase();
      let pick = 'JavaScript';
      let why = 'it runs everywhere (browser + servers via Node), has the largest beginner ecosystem, and pairs perfectly with building websites and apps you can show people.';
      if (/data|ml|ai|science|math|stat/.test(interests + ' ' + degree)) {
        pick = 'Python';
        why = 'it dominates data science, AI/ML, automation and backend work, reads like English, and has the best libraries (pandas, scikit-learn, PyTorch, FastAPI).';
      } else if (/android/.test(interests)) {
        pick = 'Kotlin';
        why = 'it is the modern first-class language for Android apps.';
      } else if (/ios|apple/.test(interests)) {
        pick = 'Swift';
        why = 'it is the first-class language for iOS/macOS apps.';
      } else if (/security|hacking/.test(interests)) {
        pick = 'Python';
        why = 'it is the scripting lingua franca of security tooling, plus you should learn Linux CLI and networking alongside it.';
      } else if (/full.?stack|web/.test(interests)) {
        pick = 'JavaScript (TypeScript soon after)';
        why = 'one language covers frontend + backend (Node), so you can build complete web apps.';
      }
      return [
        `${greet(p)}For you right now, start with **${pick}** — ${why}`,
        '',
        '**Rules that matter more than the language:**',
        '- Pick ONE and finish fundamentals before sampling others.',
        '- Build something within 2 weeks of starting; reading alone doesn\'t stick.',
        '- A second language later is cheap once you know the first.',
        '',
        `Also worth knowing eventually: ${pick.startsWith('JavaScript') ? 'Python' : 'JavaScript'}, SQL, Git, and Linux basics. These appear across almost all job listings.`,
        '',
        personalizationBlock(p),
      ].join('\n');
    }

    case 'interview': {
      const primary = top[0]?.career;
      const topics = (primary?.interviewTopics || []).slice(0, 6);
      return [
        `${greet(p)}Interview prep for ${primary ? primary.title : 'your target role'}:`,
        '',
        '**Before:** research the company; re-read your resume; prepare 3-5 STAR stories (Situation, Task, Action, Result); prepare 2-3 questions to ask them.',
        '',
        `**Topics to revise:**${topics.length ? `\n${topics.map((t) => `- ${t}`).join('\n')}` : '\n- Core skills for the role\n- A project you built\n- Behavioral questions'}`,
        '',
        '**During:** think out loud; clarify the question; it\'s fine to say "let me think"; don\'t pretend to know — explain how you\'d find out.',
        '',
        '**Practice:** 3 mock interviews (record yourself; or use a peer). Answer one question per day for two weeks.',
        '',
        '**After:** send a brief thank-you note within 24h.',
        '',
        NO_GUARANTEE_NOTE,
      ].join('\n');
    }

    case 'communication': {
      return [
        `${greet(p)}Communication is a trainable skill, and it often decides between two equally good candidates.`,
        '',
        '**Practical plan:**',
        '- **Write daily.** Short notes, summaries, or a "today I learned" post. Clarity on paper becomes clarity in speech.',
        '- **Teach it.** Explain a concept to a friend or an empty room for 2 minutes. If you can teach it, you understand it.',
        '- **Listen first.** In meetings, repeat back the request in your own words before answering.',
        '- **Structure.** Use "context → what → why → next step". Lead with the answer, then details.',
        '- **Speak regularly.** Join a study group, a club, a meetup, or record short videos of yourself.',
        '- **Ask better questions.** "What have you tried? What did you expect vs what happened?" shows rigor.',
        '',
        '**Confidence:** preparation beats charisma. Small reps (one presentation a week) compound. Nervousness is normal; it fades with repetition.',
        '',
        `Check out the Daily Motivation page for confidence-building tips too.`,
      ].join('\n');
    }

    case 'after-graduation': {
      const year = p.graduationYear ? ` (you graduate in ${p.graduationYear})` : '';
      return [
        `${greet(p)}A practical post-graduation sequence${year}:`,
        '',
        '1. **2 weeks before:** finish portfolio + resume; update LinkedIn; ask 2 mentors for references.',
        '2. **Month 1:** apply widely (internships, juniors, graduate schemes, contract work); practice interviews daily.',
        '3. **Keep learning in parallel:** one certification OR one strong project per quarter; keep skills current.',
        '4. **If you don\'t land immediately:** take a junior/internship/freelance bridge; keep applying; refine weak spots shown in interviews.',
        '5. **Fallbacks:** adjacent roles (QA → dev, support → dev, analyst → data, marketing → growth...). A first role in a related field still counts.',
        '',
        `Given your profile, good first targets are: ${topNames.join(', ') || 'pick one career and commit for 6 months'}.`,
        '',
        NO_GUARANTEE_NOTE,
      ].join('\n');
    }

    case 'roadmap': {
      const careerId = top[0]?.career.id;
      const roadmap = generateRoadmap({ careerId, profile });
      const lines = roadmap.months.map((m) => `**${m.title}**\n${m.tasks.slice(0, 2).map((t) => `- ${t.text}`).join('\n')}`);
      return [
        `${greet(p)}Here's a 6-month starter plan for **${roadmap.careerTitle}**. Open the Roadmap page to track progress:`,
        '',
        ...lines,
        '',
        'Adjust the pace to your schedule — consistency wins. Personalized tracking is saved in your browser.',
      ].join('\n');
    }

    case 'resume': {
      return [
        `${greet(p)}Resume, portfolio & LinkedIn essentials:`,
        '',
        '**Resume (1 page for students):**',
        '- Header: name, email, phone, city, LinkedIn + portfolio/GitHub links.',
        '- Education: degree, university, graduation year, relevant coursework, GPA only if strong.',
        '- Projects: 2-3 best; name + 1-line what it does + tech + your role + result. Link code/demo.',
        '- Skills: grouped (Languages / Frameworks / Tools). Only list what you can defend in an interview.',
        '- Activities: clubs, hackathons, open source, tutoring.',
        '- Verbs + results: "built", "reduced", "improved"; quantify where honest.',
        '',
        '**LinkedIn:** photo + headline ("CS student | aspiring X | building Y"), summary in your own voice, pinned projects, skills, and activity (post/comment occasionally).',
        '',
        '**Portfolio:** 2-3 case studies; what, why, how, your contribution, what you learned.',
        '',
        'Detailed checklists live on the Job Prep page.',
      ].join('\n');
    }

    case 'salary': {
      return [
        `${greet(p)}I can't guarantee salaries, offers, or career success — and you should be wary of anyone who promises you that.`,
        '',
        'What I CAN say:',
        '- Salaries vary widely by role, location, company size, experience, and education. Check current local listings and salary surveys for real numbers in YOUR market.',
        p.location ? `- You said you prefer ${p.location}; research typical entry-level ranges there.` : '- Research typical entry-level ranges in your preferred location.',
        '- Entry-level offers usually reward proven skills + projects + communication, not titles.',
        '- Compare total compensation, growth, and learning — not just the first number.',
        '',
        `Your leverage is skill + proof + preparation. Focus there.`,
      ].join('\n');
    }

    case 'internship': {
      return [
        `${greet(p)}Internship preparation:`,
        '',
        '1. **Eligibility:** check year of study, branch, CGPA and application windows.',
        '2. **Resume:** one page; highlight projects + relevant coursework; add a tailored 2-line summary.',
        '3. **Projects:** 2-3 on GitHub with READMEs; be ready to explain what YOU did.',
        '4. **Rounds:** aptitude basics, coding (if technical), technical interview, HR interview.',
        '5. **Practice:** core CS + role skills; mock interviews; STAR stories.',
        '6. **Apply early + often;** keep a tracker; prepare questions for interviewers.',
        '',
        p.degree ? `For your ${p.degree} background, look for internships in ${topNames[0] || 'your target field'} plus adjacent roles.` : 'Look for internships in your target field plus adjacent roles.',
        '',
        NO_GUARANTEE_NOTE,
      ].join('\n');
    }

    case 'coding-practice': {
      return [
        `${greet(p)}Coding practice suggestions (free to start):`,
        '',
        '- **Beginner:** short exercises — fundamentals, strings, arrays, basic logic. Aim for daily 20-30 min.',
        '- **Interview prep:** easy → medium problems on arrays, strings, hash maps, two-pointer, sliding window, recursion, binary search, sorting; then trees/graphs.',
        '- **Patterns:** recognize ~15 recurring problem patterns instead of memorizing solutions.',
        '- **Review:** after solving, re-read optimal solutions; note your weak topics; redo them in a week.',
        '- **Projects still matter:** practice sites build speed; projects build proof.',
        '',
        p.skills.length ? `Start with problems in ${p.skills[0]}.` : 'Start with your chosen first language.',
      ].join('\n');
    }

    case 'motivation': {
      return [
        `${greet(p)}Feeling stuck or overwhelmed is normal — especially when learning something big.`,
        '',
        '**Try this:**',
        '- Shrink the task. "Today I learn loops" beats "become a developer".',
        '- 25-minute focus blocks + 5-min breaks. Finish one small win before stopping.',
        '- Review what you\'ve already learned — you\'ve come further than it feels.',
        '- Switch modes: if reading stalls, build; if stuck on code, walk away 10 minutes.',
        '- Ask for help early; everyone does.',
        '',
        `The Daily Motivation page has quotes + study/time-management tips. One step today is enough. Keep going.`,
      ].join('\n');
    }

    default: {
      const extra = personalizationBlock(p);
      return [
        `${greet(p)}Great question. Here's my practical take:`,
        '',
        `1. **Clarify the goal.** What outcome do you want? (a role, a skill, a decision, an application?)`,
        `2. **Match to your profile.** ${extra}`,
        `3. **Pick one next step** you can finish this week — small, concrete, verifiable.`,
        `4. **Learn → build → show.** Pair every learning step with something you create; share it for feedback.`,
        `5. **Review weekly** and adjust.`,
        '',
        `If it helps, ask me something specific like: "Which career is best for me?", "What skills should I learn?", "How can I get my first job?", "Which programming language should I learn?", "How do I prepare for interviews?", "How can I improve my communication skills?", or "What should I do after graduation?"`,
        '',
        NO_GUARANTEE_NOTE,
      ].join('\n');
    }
  }
}

// ---------------------------------------------------------------------------
// Providers
// ---------------------------------------------------------------------------

function mockProvider({ question, profile }) {
  const intent = detectIntent(question);
  return {
    text: answerForIntent(intent, question, profile),
    intent,
    provider: 'mock',
  };
}

/**
 * Call a developer-supplied backend proxy. The proxy (not this frontend)
 * should hold provider credentials. Contract:
 *   POST { question, profile, history, model } -> { text: string } | { answer: string }
 */
async function remoteProvider({ question, profile, history }) {
  if (!AI_API_URL) {
    throw new Error('VITE_AI_API_URL is not configured for remote AI provider.');
  }
  const response = await fetch(AI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question,
      profile,
      history,
      model: AI_MODEL,
      systemPrompt:
        'You are Career Compass, an encouraging career mentor for students. Give practical, personalized, easy-to-understand advice. Never guarantee jobs, salaries, or career success. Keep answers concise.',
    }),
  });
  if (!response.ok) throw new Error(`AI proxy responded ${response.status}`);
  const data = await response.json();
  const text = data.text ?? data.answer ?? data.message ?? '';
  if (!text) throw new Error('AI proxy returned an empty response.');
  return { text, intent: 'remote', provider: 'remote' };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Ask the career advisor. Always resolves; falls back to the mock mentor
 * if a remote provider fails, so the UI never breaks.
 *
 * @param {string} question
 * @param {object} profile  student profile
 * @param {{ history?: Array<{role:string, content:string}> }} options
 * @returns {Promise<{ text: string, intent: string, provider: string, fallback?: boolean }>}
 */
export async function askCareerAdvisor(question, profile = {}, options = {}) {
  const cleanQuestion = String(question || '').trim();
  if (!cleanQuestion) {
    return { text: 'Ask me anything about your career — e.g. "Which career is best for me?"', intent: 'empty', provider: 'mock' };
  }

  const { history = [] } = options;

  if (AI_PROVIDER === 'remote') {
    try {
      return await remoteProvider({ question: cleanQuestion, profile, history });
    } catch (err) {
      const fallback = mockProvider({ question: cleanQuestion, profile });
      return { ...fallback, fallback: true, fallbackReason: err.message };
    }
  }

  // Small artificial latency in mock mode feels natural in chat UIs; keep tiny.
  await new Promise((resolve) => setTimeout(resolve, 350));
  return mockProvider({ question: cleanQuestion, profile });
}

/** Metadata for the UI. */
export function aiServiceInfo() {
  return {
    provider: AI_PROVIDER,
    remoteConfigured: AI_PROVIDER === 'remote' && Boolean(AI_API_URL),
    model: AI_MODEL,
    worksWithoutApiKey: true,
  };
}

