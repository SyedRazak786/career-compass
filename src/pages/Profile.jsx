import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, Trash2, ArrowRight, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import TagInput from '../components/ui/TagInput';
import { readJSON, removeKey, writeJSON, STORAGE_KEYS } from '../services/storage';
import { EDUCATION_OPTIONS, EMPTY_PROFILE, validateProfile } from '../utils/validation';

const SKILL_SUGGESTIONS = ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'HTML', 'CSS', 'Git', 'Excel', 'Data Analysis', 'Communication', 'Leadership', 'Problem Solving', 'Figma', 'Project Management', 'Machine Learning'];
const INTEREST_SUGGESTIONS = ['Web Development', 'Artificial Intelligence', 'Data Science', 'Cybersecurity', 'Cloud Computing', 'UI/UX Design', 'Digital Marketing', 'Business', 'Robotics', 'Mobile Apps', 'Research', 'Entrepreneurship'];
const SUBJECT_SUGGESTIONS = ['Mathematics', 'Computer Science', 'Statistics', 'Physics', 'English', 'Economics', 'Business Studies', 'Design', 'Psychology', 'Biology', 'Chemistry'];

export default function Profile() {
  const navigate = useNavigate();
  const [form, setForm] = useState(() => ({ ...EMPTY_PROFILE, ...(readJSON(STORAGE_KEYS.profile, {}) || {}) }));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [saved, setSaved] = useState(false);
  const [showAllErrors, setShowAllErrors] = useState(false);

  // clear "saved" notice after a moment
  useEffect(() => {
    if (!saved) return undefined;
    const t = setTimeout(() => setSaved(false), 3000);
    return () => clearTimeout(t);
  }, [saved]);

  function setField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setSaved(false);
    if (touched[field]) validateField(field, value);
  }

  function validateField(field, value) {
    const { errors: all } = validateProfile({ ...form, [field]: value });
    setErrors((e) => ({ ...e, [field]: all[field] }));
  }

  function blurField(field) {
    setTouched((t) => ({ ...t, [field]: true }));
    validateField(field, form[field]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { errors: allErrors, isValid } = validateProfile(form);
    setErrors(allErrors);
    setTouched(Object.fromEntries(Object.keys(EMPTY_PROFILE).map((k) => [k, true])));
    setShowAllErrors(true);
    if (!isValid) {
      // focus first invalid field
      const first = document.querySelector('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    writeJSON(STORAGE_KEYS.profile, form);
    setSaved(true);
    // go to advisor after short pause so user sees confirmation
    setTimeout(() => navigate('/advisor'), 900);
  }

  function handleClear() {
    removeKey(STORAGE_KEYS.profile);
    setForm({ ...EMPTY_PROFILE });
    setErrors({});
    setTouched({});
    setSaved(false);
  }

  const fieldError = (field) => (touched[field] || showAllErrors ? errors[field] : undefined);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <SectionHeader
          align="left"
          eyebrow="Student Profile"
          title="Tell us about you"
          subtitle="Your profile powers personalized career matches, AI advice and your learning roadmap. Saved privately in your browser (localStorage) — nothing leaves your device."
        />

        <Card className="mt-8 p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="label">Full name <span className="text-red-500">*</span></label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                onBlur={() => blurField('name')}
                placeholder="e.g. Aisha Khan"
                autoComplete="name"
                aria-invalid={Boolean(fieldError('name'))}
                aria-describedby={fieldError('name') ? 'name-error' : undefined}
                className={`input ${fieldError('name') ? 'input-error' : ''}`}
              />
              {fieldError('name') && <FieldError id="name-error">{fieldError('name')}</FieldError>}
            </div>

            {/* Age + graduation year */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="age" className="label">Age <span className="text-red-500">*</span></label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  inputMode="numeric"
                  min={10}
                  max={100}
                  value={form.age}
                  onChange={(e) => setField('age', e.target.value)}
                  onBlur={() => blurField('age')}
                  placeholder="e.g. 20"
                  aria-invalid={Boolean(fieldError('age'))}
                  aria-describedby={fieldError('age') ? 'age-error' : undefined}
                  className={`input ${fieldError('age') ? 'input-error' : ''}`}
                />
                {fieldError('age') && <FieldError id="age-error">{fieldError('age')}</FieldError>}
              </div>
              <div>
                <label htmlFor="graduationYear" className="label">Graduation year <span className="text-red-500">*</span></label>
                <input
                  id="graduationYear"
                  name="graduationYear"
                  type="number"
                  inputMode="numeric"
                  value={form.graduationYear}
                  onChange={(e) => setField('graduationYear', e.target.value)}
                  onBlur={() => blurField('graduationYear')}
                  placeholder={`e.g. ${new Date().getFullYear() + 1}`}
                  aria-invalid={Boolean(fieldError('graduationYear'))}
                  aria-describedby={fieldError('graduationYear') ? 'graduationYear-error' : undefined}
                  className={`input ${fieldError('graduationYear') ? 'input-error' : ''}`}
                />
                {fieldError('graduationYear') && <FieldError id="graduationYear-error">{fieldError('graduationYear')}</FieldError>}
              </div>
            </div>

            {/* Education + degree */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="education" className="label">Education qualification <span className="text-red-500">*</span></label>
                <select
                  id="education"
                  name="education"
                  value={form.education}
                  onChange={(e) => setField('education', e.target.value)}
                  onBlur={() => blurField('education')}
                  aria-invalid={Boolean(fieldError('education'))}
                  aria-describedby={fieldError('education') ? 'education-error' : undefined}
                  className={`input ${fieldError('education') ? 'input-error' : ''}`}
                >
                  <option value="">Select your qualification…</option>
                  {EDUCATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {fieldError('education') && <FieldError id="education-error">{fieldError('education')}</FieldError>}
              </div>
              <div>
                <label htmlFor="currentDegree" className="label">Current degree or course <span className="text-red-500">*</span></label>
                <input
                  id="currentDegree"
                  name="currentDegree"
                  type="text"
                  value={form.currentDegree}
                  onChange={(e) => setField('currentDegree', e.target.value)}
                  onBlur={() => blurField('currentDegree')}
                  placeholder="e.g. B.Tech Computer Science, BBA, 12th Science"
                  aria-invalid={Boolean(fieldError('currentDegree'))}
                  aria-describedby={fieldError('currentDegree') ? 'currentDegree-error' : undefined}
                  className={`input ${fieldError('currentDegree') ? 'input-error' : ''}`}
                />
                {fieldError('currentDegree') && <FieldError id="currentDegree-error">{fieldError('currentDegree')}</FieldError>}
              </div>
            </div>

            {/* Technical skills */}
            <div>
              <label htmlFor="technicalSkills" className="label">Technical skills</label>
              <TagInput
                id="technicalSkills"
                value={form.technicalSkills}
                onChange={(v) => setField('technicalSkills', v)}
                placeholder="e.g. Python, React, Excel — press Enter"
                suggestions={SKILL_SUGGESTIONS}
                error={fieldError('technicalSkills')}
              />
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">Add at least one skill, interest, or favourite subject.</p>
              {fieldError('technicalSkills') && <FieldError>{fieldError('technicalSkills')}</FieldError>}
            </div>

            {/* Areas of interest */}
            <div>
              <label htmlFor="areasOfInterest" className="label">Areas of interest</label>
              <TagInput
                id="areasOfInterest"
                value={form.areasOfInterest}
                onChange={(v) => setField('areasOfInterest', v)}
                placeholder="e.g. AI, Web Development, Design"
                suggestions={INTEREST_SUGGESTIONS}
              />
            </div>

            {/* Favourite subjects */}
            <div>
              <label htmlFor="favouriteSubjects" className="label">Favourite subjects</label>
              <TagInput
                id="favouriteSubjects"
                value={form.favouriteSubjects}
                onChange={(v) => setField('favouriteSubjects', v)}
                placeholder="e.g. Mathematics, Computer Science"
                suggestions={SUBJECT_SUGGESTIONS}
              />
            </div>

            {/* Career goals */}
            <div>
              <label htmlFor="careerGoals" className="label">Career goals <span className="text-red-500">*</span></label>
              <textarea
                id="careerGoals"
                name="careerGoals"
                rows={3}
                value={form.careerGoals}
                onChange={(e) => setField('careerGoals', e.target.value)}
                onBlur={() => blurField('careerGoals')}
                placeholder="e.g. Become a full-stack developer, work remotely, contribute to open source…"
                maxLength={500}
                aria-invalid={Boolean(fieldError('careerGoals'))}
                aria-describedby={fieldError('careerGoals') ? 'careerGoals-error' : undefined}
                className={`input ${fieldError('careerGoals') ? 'input-error' : ''}`}
              />
              <div className="mt-1 text-right text-xs text-slate-400">{String(form.careerGoals || '').length}/500</div>
              {fieldError('careerGoals') && <FieldError id="careerGoals-error">{fieldError('careerGoals')}</FieldError>}
            </div>

            {/* Preferred job location */}
            <div>
              <label htmlFor="preferredJobLocation" className="label">Preferred job location <span className="text-red-500">*</span></label>
              <input
                id="preferredJobLocation"
                name="preferredJobLocation"
                type="text"
                value={form.preferredJobLocation}
                onChange={(e) => setField('preferredJobLocation', e.target.value)}
                onBlur={() => blurField('preferredJobLocation')}
                placeholder="e.g. Bengaluru, Remote, United Kingdom"
                autoComplete="address-level2"
                aria-invalid={Boolean(fieldError('preferredJobLocation'))}
                aria-describedby={fieldError('preferredJobLocation') ? 'preferredJobLocation-error' : undefined}
                className={`input ${fieldError('preferredJobLocation') ? 'input-error' : ''}`}
              />
              {fieldError('preferredJobLocation') && <FieldError id="preferredJobLocation-error">{fieldError('preferredJobLocation')}</FieldError>}
            </div>

            {/* status messages */}
            {saved && (
              <div role="status" className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Profile saved! Taking you to your AI advisor…
              </div>
            )}
            {showAllErrors && !saved && Object.keys(errors).filter((k) => errors[k]).length > 0 && (
              <div role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                <AlertCircle className="h-4 w-4" /> Please fix the {Object.keys(errors).filter((k) => errors[k]).length} highlighted field(s) below.
              </div>
            )}

            {/* actions */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <Button type="submit" size="lg" className="sm:flex-1">
                <Save className="h-4 w-4" /> Save profile
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={handleClear}>
                <Trash2 className="h-4 w-4" /> Clear
              </Button>
            </div>
          </form>
        </Card>

        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Want a preview first? <Link to="/advisor" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">Chat with the AI advisor</Link>
          {' '}or <Link to="/careers" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">browse careers</Link>. You can come back anytime.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <Sparkles className="h-3.5 w-3.5" /> Fields marked <span className="text-red-500">*</span> are required.
        </div>
      </motion.div>

      <div className="mt-8 hidden text-center sm:block">
        <Button to="/careers" variant="ghost" size="sm">Skip for now — explore careers <ArrowRight className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}

function FieldError({ id, children }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
      <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" /> {children}
    </p>
  );
}
