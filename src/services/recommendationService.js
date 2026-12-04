import { CAREERS } from '../data/careers.js';

/**
 * Rule-based career recommendation engine.
 * Works fully offline (no AI API key). Scores each career against the
 * student's skills, interests, favourite subjects, education and goals.
 */

function norm(text) {
  return String(text || '').toLowerCase().trim();
}

/** Accept arrays or comma/newline separated strings. */
export function toList(value) {
  if (Array.isArray(value)) return value.map(norm).filter(Boolean);
  return norm(value)
    .split(/[,;\n]| and /)
    .map((s) => s.trim())
    .filter(Boolean);
}

function haystackFor(career) {
  return [
    career.title,
    career.shortTitle,
    career.category,
    career.tagline,
    career.description,
    ...(career.keywords || []),
    ...(career.requiredSkills || []),
  ]
    .join(' ')
    .toLowerCase();
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Whole-word match (not raw substring, so "ai" doesn't match inside "engineering"). */
function wordMatch(word, haystack) {
  if (!word) return false;
  const re = new RegExp(`(^|[^a-z0-9+#.])${escapeRegex(word)}(?=[^a-z0-9+#.]|$)`, 'i');
  return re.test(haystack);
}

const SHORT_KEEP = new Set(['ai', 'ml', 'ux', 'ui', 'it', 'qa', 'hr', 'go', 'c#']);

/**
 * Fuzzy match: whole-word match of token; for multi-word tokens, all
 * significant words must appear. Short keywords like "ai"/"ml" are kept.
 */
function tokenMatch(token, haystack) {
  if (!token) return false;
  const t = String(token).toLowerCase().trim();
  if (!t) return false;
  if (wordMatch(t, haystack)) return true;
  // e.g. user typed "reactjs" vs keyword "react", or "web development" vs "web" + "development"
  const words = t.split(/[^a-z0-9+#.]+/).filter((w) => w.length >= 3 || SHORT_KEEP.has(w));
  if (words.length > 1) return words.every((w) => wordMatch(w, haystack));
  if (words.length === 1) return wordMatch(words[0], haystack);
  return false;
}

export function scoreCareer(career, profile = {}) {
  const haystack = haystackFor(career);
  const skills = toList(profile.technicalSkills);
  const interests = toList(profile.areasOfInterest);
  const subjects = toList(profile.favouriteSubjects);
  const goals = toList(profile.careerGoals);
  const education = norm(profile.education);
  const degree = norm(profile.currentDegree);

  const reasons = [];
  let score = 0;

  const matchedSkills = skills.filter((s) => tokenMatch(s, haystack));
  if (matchedSkills.length) {
    score += matchedSkills.length * 4;
    reasons.push(`Matches your skills: ${matchedSkills.slice(0, 3).join(', ')}`);
  }

  const matchedInterests = interests.filter((s) => tokenMatch(s, haystack));
  if (matchedInterests.length) {
    score += matchedInterests.length * 5;
    reasons.push(`Fits your interests: ${matchedInterests.slice(0, 3).join(', ')}`);
  }

  const matchedSubjects = subjects.filter((s) => tokenMatch(s, haystack));
  if (matchedSubjects.length) {
    score += matchedSubjects.length * 3;
    reasons.push(`Connects with favourite subjects: ${matchedSubjects.slice(0, 3).join(', ')}`);
  }

  const matchedGoals = goals.filter((s) => tokenMatch(s, haystack));
  if (matchedGoals.length) {
    score += matchedGoals.length * 4;
    reasons.push(`Aligns with your career goals`);
  }

  // Education / degree relevance (light touch; careers are open to most backgrounds)
  const technicalEducation = /(computer|software|information|data|science|engineering|math|statistic|it\b|technology)/.test(
    `${education} ${degree}`
  );
  const technicalCareer = ['Software Engineering', 'Data & AI', 'Security', 'Cloud & DevOps'].includes(career.category);
  if (technicalEducation && technicalCareer) {
    score += 3;
    reasons.push('Your education background is a natural fit');
  }

  // Keyword hits in free-text goals
  const goalText = norm(profile.careerGoals);
  if (goalText && tokenMatch(goalText, haystack)) score += 2;

  return { career, score, reasons };
}

/**
 * Rank all careers for a profile. Returns [{ career, matchScore, reasons }].
 * matchScore is normalized 0-100 (relative to the top match).
 */
export function recommendCareers(profile = {}, careers = CAREERS) {
  const scored = careers.map((c) => scoreCareer(c, profile));
  const maxScore = Math.max(...scored.map((s) => s.score), 0);
  const hasSignal = maxScore > 0;

  const ranked = scored
    .map(({ career, score, reasons }) => ({
      career,
      rawScore: score,
      // With no profile signal yet, show a neutral baseline so users can browse.
      matchScore: hasSignal ? Math.round((score / maxScore) * 95) + (score > 0 ? 5 : 0) : 55,
      reasons: reasons.length ? reasons : ['Explore this path and see if it fits your interests'],
    }))
    .sort((a, b) => b.rawScore - a.rawScore); // stable sort keeps original order when scores tie

  return ranked;
}

/** Top N recommendations for the profile. */
export function topRecommendations(profile, n = 4) {
  return recommendCareers(profile).slice(0, n);
}


