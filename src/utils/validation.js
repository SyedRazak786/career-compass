/**
 * Student profile form validation. Returns { errors, isValid }.
 * Fields: name, age, education, currentDegree, graduationYear,
 * technicalSkills, areasOfInterest, favouriteSubjects, careerGoals,
 * preferredJobLocation.
 */

export const EDUCATION_OPTIONS = [
  'High School',
  'Diploma',
  'Undergraduate (Bachelor\'s in progress)',
  'Bachelor\'s Degree',
  'Master\'s in progress',
  'Master\'s Degree',
  'PhD / Doctorate',
  'Self-taught',
  'Other',
];

export function validateProfile(values) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  // Name
  const name = String(values.name || '').trim();
  if (!name) errors.name = 'Name is required.';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (name.length > 60) errors.name = 'Name must be under 60 characters.';
  else if (!/^[\p{L}\s'.-]+$/u.test(name)) errors.name = 'Name contains invalid characters.';

  // Age
  const ageRaw = String(values.age ?? '').trim();
  if (ageRaw === '') errors.age = 'Age is required.';
  else {
    const age = Number(ageRaw);
    if (!Number.isFinite(age) || !Number.isInteger(age)) errors.age = 'Age must be a whole number.';
    else if (age < 10 || age > 100) errors.age = 'Age must be between 10 and 100.';
  }

  // Education
  if (!String(values.education || '').trim()) errors.education = 'Select your education qualification.';

  // Current degree / course
  const degree = String(values.currentDegree || '').trim();
  if (!degree) errors.currentDegree = 'Current degree or course is required.';
  else if (degree.length > 80) errors.currentDegree = 'Keep it under 80 characters.';

  // Graduation year
  const gradRaw = String(values.graduationYear ?? '').trim();
  if (gradRaw === '') errors.graduationYear = 'Graduation year is required.';
  else {
    const year = Number(gradRaw);
    if (!Number.isInteger(year)) errors.graduationYear = 'Graduation year must be a year (e.g. 2026).';
    else if (year < currentYear - 15 || year > currentYear + 10) {
      errors.graduationYear = `Enter a year between ${currentYear - 15} and ${currentYear + 10}.`;
    }
  }

  // At least one technical skill OR area of interest OR favourite subject
  const skills = toArray(values.technicalSkills);
  const interests = toArray(values.areasOfInterest);
  const subjects = toArray(values.favouriteSubjects);

  if (!skills.length && !interests.length && !subjects.length) {
    const msg = 'Add at least one: a technical skill, area of interest, or favourite subject.';
    errors.technicalSkills = msg;
  }

  // Career goals
  const goals = String(values.careerGoals || '').trim();
  if (!goals) errors.careerGoals = 'Tell us your career goals (a sentence is fine).';
  else if (goals.length > 500) errors.careerGoals = 'Keep career goals under 500 characters.';

  // Preferred job location
  const location = String(values.preferredJobLocation || '').trim();
  if (!location) errors.preferredJobLocation = 'Preferred job location is required.';
  else if (location.length > 60) errors.preferredJobLocation = 'Keep it under 60 characters.';

  return { errors, isValid: Object.keys(errors).length === 0 };
}

/** Accept arrays or comma/newline separated strings. */
export function toArray(value) {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  return String(value || '')
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const EMPTY_PROFILE = {
  name: '',
  age: '',
  education: '',
  currentDegree: '',
  graduationYear: '',
  technicalSkills: [],
  areasOfInterest: [],
  favouriteSubjects: [],
  careerGoals: '',
  preferredJobLocation: '',
};
