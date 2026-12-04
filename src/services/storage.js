/**
 * Safe localStorage wrapper.
 * - All keys are namespaced under `career-compass:`.
 * - Failures (private mode, quota, corrupt JSON) never crash the app.
 */

const NAMESPACE = 'career-compass';

export const STORAGE_KEYS = {
  profile: `${NAMESPACE}:profile`,
  progress: `${NAMESPACE}:progress`, // roadmap progress: { [careerId]: { [stepKey]: true } }
  theme: `${NAMESPACE}:theme`, // 'light' | 'dark'
  chat: `${NAMESPACE}:chat`, // advisor conversation history
  selectedCareer: `${NAMESPACE}:selected-career`, // career id used for roadmap
  jobPrepChecklist: `${NAMESPACE}:job-prep-checklist`,
};

function isAvailable() {
  try {
    const probe = `${NAMESPACE}:__probe__`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

const available = typeof window !== 'undefined' && isAvailable();

export function readJSON(key, fallback) {
  if (!available) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === undefined ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  if (!available) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false; // quota exceeded etc. — fail silently, app keeps working
  }
}

export function readString(key, fallback = null) {
  if (!available) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : raw;
  } catch {
    return fallback;
  }
}

export function writeString(key, value) {
  if (!available) return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key) {
  if (!available) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* noop */
  }
}
