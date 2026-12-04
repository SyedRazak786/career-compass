/** Job & internship preparation content. */

export const RESUME_GUIDANCE = {
  title: 'Resume Preparation',
  intro:
    'A strong student resume is one page, honest, and tailored. It should prove you can do the job before you have the job.',
  sections: [
    { title: 'Header', points: ['Full name, city, phone, professional email, LinkedIn URL, GitHub/portfolio URL.', 'No photo needed in most technical markets; no age/marital status.'] },
    { title: 'Summary (2 lines)', points: ['Who you are + what you can do + what you\'re looking for.', 'Example: "CS student graduating 2026; built 3 full-stack apps; seeking a junior developer role."'] },
    { title: 'Education', points: ['Degree, institution, expected/actual graduation year.', 'Relevant coursework (3-5), GPA only if ≥ 7/10 or 3.0/4.0, honors.', 'Certifications listed honestly.'] },
    { title: 'Projects (proof!)', points: ['2-3 best projects: name, one-line purpose, tech stack, YOUR contribution, result.', 'Link to live demo + code. Quantify if honest ("500 users", "reduced load time 40%").'] },
    { title: 'Skills', points: ['Grouped: Languages / Frameworks / Tools / Concepts.', 'Only list what you can defend in an interview.'] },
    { title: 'Experience & Activities', points: ['Internships, part-time, freelance, open source, hackathons, clubs, tutoring.', 'Action verbs + outcomes.'] },
  ],
  tips: [
    'Tailor keywords to each job description — honestly.',
    'Reverse-chronological order. Consistent dates and formatting.',
    'PDF export; file name like Firstname_Lastname_Resume.pdf.',
    'Spell-check; ask someone to review. No fluff.',
  ],
};

export const INTERVIEW_QUESTIONS = {
  behavioral: [
    'Tell me about yourself.',
    'Why this company / role?',
    'What are your strengths and weaknesses?',
    'Describe a challenge you faced and how you handled it.',
    'Tell me about a time you failed. What did you learn?',
    'Tell me about a time you worked in a team.',
    'Describe a conflict with a teammate and how you resolved it.',
    'What\'s your biggest achievement so far?',
    'How do you handle pressure / tight deadlines?',
    'Why should we hire you?',
    'Where do you see yourself in 3-5 years?',
    'What are your career goals?',
    'Tell me about a time you received critical feedback.',
    'What questions do you have for us?',
  ],
  technical_general: [
    'Explain a project you built — architecture, choices, trade-offs.',
    'What did you find hardest in your projects, and how did you solve it?',
    'How do you debug a problem you\'ve never seen before?',
    'How do you keep learning new technology?',
    'What is your process from requirement to shipped feature?',
    'How do you ensure code quality?',
    'Describe version control (Git) workflows you\'ve used.',
  ],
  star_method: {
    title: 'STAR method for behavioral questions',
    steps: [
      { letter: 'S', name: 'Situation', detail: 'Brief context. What was going on?' },
      { letter: 'T', name: 'Task', detail: 'What did YOU need to achieve?' },
      { letter: 'A', name: 'Action', detail: 'What did YOU specifically do? (Not "we" only.)' },
      { letter: 'R', name: 'Result', detail: 'What happened? Numbers if honest. What did you learn?' },
    ],
  },
};

export const CODING_PRACTICE = {
  title: 'Coding Practice Suggestions',
  intro: 'Speed and pattern recognition come from reps. Pair practice with real projects.',
  stages: [
    { stage: 'Week 1-2: Basics', items: ['Syntax fluency in one language.', 'Strings, arrays, loops, conditionals.', 'Reading input, producing output.'] },
    { stage: 'Week 3-4: Core structures', items: ['Hash maps/sets, stacks, queues.', 'Two-pointer, sliding window.', 'Binary search, basic sorting.'] },
    { stage: 'Week 5-8: Interview patterns', items: ['Recursion + backtracking basics.', 'Trees, graphs (BFS/DFS).', 'Prefix sums, greedy, simple DP.', 'Time/space complexity analysis.'] },
  ],
  advice: [
    'Solve first, check solution after. Note your weak topics.',
    'Re-solve problems from 3 days ago without notes.',
    'Explain your solution aloud before coding.',
    'Time-box: 20-30 min easy, 45 min medium.',
    'Maintain a mistakes notebook.',
  ],
};

export const INTERNSHIP_PREP = {
  title: 'Internship Preparation',
  steps: [
    'Check eligibility: year, branch, CGPA, location, duration, application dates.',
    'Tailor a 1-page resume; strengthen projects section.',
    'Prepare core subjects + role-specific skills.',
    'Practice aptitude basics if there\'s a screening round.',
    'Do mock coding rounds (if technical) and mock HR interviews.',
    'Prepare STAR stories.',
    'Apply early; apply widely; track everything.',
    'Send thank-you notes after interviews.',
  ],
  fallbacks: [
    'Internship at a smaller company still counts.',
    'Remote/unpaid only if you can afford it; prioritize paid + learning.',
    'Projects + hackathons + open source build proof when no internship exists.',
    'Adjacent-role internships (QA, support, research assistant...) are valid stepping stones.',
  ],
};

export const JOB_APPLICATION_TIPS = [
  'Read the job description twice; mirror its keywords honestly in your resume.',
  'Apply within the first week postings go live.',
  'Write a short cover note: why you + why this role + evidence.',
  'Apply to more roles, not just the "dream" list; expand location/level.',
  'Keep a tracker: company, role, date, status, contact.',
  'Follow up politely after 5-7 days.',
  'Ask for referrals from alumni/friends — warm intros convert.',
  'Prepare before every interview; debrief after.',
  'Never fabricate experience. Honest gaps + learning plan > lies.',
  'Accept rejections as data; iterate resume + prep.',
];

export const LINKEDIN_TIPS = [
  'Clear headshot + banner; headline: "Role you want | what you build | seeking X".',
  'Summary in first person, plain language, keywords, links.',
  'Pin your best projects; link code/demos.',
  'List skills; ask classmates/colleagues to endorse honestly.',
  'Post/learn publicly occasionally; comment thoughtfully on others.',
  'Add education, projects, certifications accurately.',
  'Customize URL: linkedin.com/in/yourname.',
  'Connect with classmates, alumni, recruiters; personalize connection notes.',
  'Join relevant groups; engage, don\'t spam.',
  'Keep it consistent with your resume.',
];

/** Checklist ids for progress tracking on the Job Prep page. */
export const JOB_PREP_CHECKLIST = [
  { id: 'resume', label: 'Resume finalized (1 page, proof-based, spell-checked)' },
  { id: 'linkedin', label: 'LinkedIn profile updated + URL shared' },
  { id: 'portfolio', label: 'Portfolio / GitHub pinned projects ready' },
  { id: 'stories', label: '3-5 STAR stories prepared' },
  { id: 'coding', label: 'Coding practice routine started' },
  { id: 'questions', label: 'Interview questions practiced aloud' },
  { id: 'research', label: 'Target companies/roles researched' },
  { id: 'tracker', label: 'Application tracker created' },
  { id: 'network', label: 'Reached out to 3 people in my network' },
  { id: 'apply', label: 'Applying to internships/jobs this week' },
];
