import { getCareerById } from '../data/careers.js';
import { toList } from './recommendationService.js';

/**
 * Personalized 6-month learning roadmap generator.
 * Pure logic — no AI API key required. Adapts to the student's existing
 * skills and chosen career. Returns trackable steps.
 */

const FUNDAMENTALS = {
  'software-developer': 'programming fundamentals in your chosen language',
  'full-stack-developer': 'HTML, CSS, JavaScript and Git fundamentals',
  'ai-ml-engineer': 'Python + core math (linear algebra, probability, statistics)',
  'data-analyst': 'spreadsheets, SQL basics and descriptive statistics',
  'data-scientist': 'Python, statistics and data-cleaning basics',
  'cybersecurity-analyst': 'networking + Linux fundamentals',
  'ui-ux-designer': 'design principles + Figma basics',
  'cloud-engineer': 'Linux + networking + one cloud platform basics',
  'digital-marketing-specialist': 'marketing fundamentals + analytics basics',
  'business-analyst': 'requirements, process mapping + communication basics',
};

const CORE_SKILLS = {
  'software-developer': ['data structures & algorithms', 'testing', 'clean code + Git workflows'],
  'full-stack-developer': ['a frontend framework (React)', 'a backend framework + APIs', 'databases + auth + deployment'],
  'ai-ml-engineer': ['classical ML', 'deep learning (PyTorch)', 'ML deployment + MLOps basics'],
  'data-analyst': ['advanced SQL', 'data visualization (Power BI/Tableau)', 'real-world data cleaning'],
  'data-scientist': ['modeling with scikit-learn', 'experiment design (A/B testing)', 'data storytelling'],
  'cybersecurity-analyst': ['security concepts + OWASP', 'security tooling + labs', 'incident response process'],
  'ui-ux-designer': ['UX research', 'UI craft + design systems in Figma', 'accessibility + prototyping'],
  'cloud-engineer': ['core cloud services', 'containers (Docker/Kubernetes)', 'IaC + CI/CD + reliability'],
  'digital-marketing-specialist': ['SEO + SEM', 'content + social strategy', 'analytics + A/B testing'],
  'business-analyst': ['requirements elicitation', 'process modeling', 'data basics + Agile delivery'],
};

function month(monthNumber, title, goals, tasks) {
  return {
    month: monthNumber,
    title,
    goals,
    tasks: tasks.map((text, i) => ({ key: `m${monthNumber}-t${i + 1}`, text })),
  };
}

/**
 * Build a 6-month plan.
 * @param {object} opts { careerId, profile }
 */
export function generateRoadmap({ careerId, profile = {} } = {}) {
  const career = getCareerById(careerId);
  const name = career ? career.title : 'your target career';
  const fundamentals = FUNDAMENTALS[careerId] || 'core fundamentals for your target role';
  const coreSkills = CORE_SKILLS[careerId] || ['core skills', 'practical tooling', 'professional practices'];
  const knownSkills = toList(profile.technicalSkills);

  const knownNote = knownSkills.length
    ? `You already list ${knownSkills.slice(0, 3).join(', ')} — speed through basics and go deeper on gaps.`
    : 'Start from scratch; consistency beats intensity.';

  const roadmapCareerSteps = career ? career.learningRoadmap.map((r) => r.detail) : [];

  const plan = [
    month(
      1,
      `Month 1: Learn ${fundamentals}`,
      ['Build a solid base before going deeper.', knownNote],
      [
        `Study ${fundamentals}.`,
        'Complete daily practice exercises (30–60 min).',
        'Set up your workspace + version control / portfolio skeleton.',
        'Write notes; revisit anything fuzzy at week end.',
      ]
    ),
    month(
      2,
      `Month 2: Improve technical skills — ${coreSkills[0]}`,
      [`Get comfortable with ${coreSkills[0]}.`, career ? `First roadmap stage for ${name}: ${roadmapCareerSteps[0] || 'deepen core skills'}` : 'Deepen core skills.'],
      [
        `Deep-dive ${coreSkills[0]} with structured tutorials.`,
        'Apply it in 3+ small exercises of rising difficulty.',
        'Join a study community / discuss weekly what you learned.',
        'Add what you learn to your notes and portfolio drafts.',
      ]
    ),
    month(
      3,
      'Month 3: Build practical projects',
      ['Ship something real.', `Project ideas for ${name}: see the career page.`],
      [
        `Build Project 1 (small): ${career?.beginnerProjects?.[0] || 'a focused practice project'}.`,
        `Build Project 2 (medium): ${career?.beginnerProjects?.[1] || 'a bigger practice project'}.`,
        'Write a clear README; document what you built and why.',
        'Get feedback on your project from a peer or mentor.',
      ]
    ),
    month(
      4,
      `Month 4: Learn advanced concepts — ${coreSkills[1]} & ${coreSkills[2]}`,
      ['Level up beyond basics.', career ? `Later roadmap stages for ${name}.` : 'Advanced topics.'],
      [
        `Study ${coreSkills[1]}.`,
        `Study ${coreSkills[2]}.`,
        roadmapCareerSteps[2] || 'Explore advanced topics in your field.',
        'Upgrade one of your Month-3 projects using what you learned.',
        'Publish your work (portfolio site or GitHub).',
      ]
    ),
    month(
      5,
      'Month 5: Prepare for interviews',
      ['Practice explaining your work.', `Interview topics for ${name}.`],
      [
        career?.interviewTopics?.[0] ? `Practice: ${career.interviewTopics[0]}.` : 'Practice common interview questions.',
        career?.interviewTopics?.[3] ? `Practice: ${career.interviewTopics[3]}.` : 'Practice scenario questions.',
        'Do 3 mock interviews (record yourself or practice with a peer).',
        'Polish resume + LinkedIn + portfolio; write STAR stories from your projects.',
        'Research companies/roles you want; prepare questions to ask.',
      ]
    ),
    month(
      6,
      'Month 6: Apply for internships and jobs',
      ['Turn preparation into applications.', `Opportunities for ${name}.`],
      [
        `Target ${career?.jobOpportunities?.slice(0, 3).join(', ') || 'internship and junior roles'}.`,
        'Apply to 5+ roles per week with tailored resumes/messages.',
        'Message people in your network; ask for referrals politely.',
        'Attend campus events / virtual career fairs / meetups.',
        'Track applications in a simple log; follow up politely.',
      ]
    ),
  ];

  return {
    careerId,
    careerTitle: name,
    generatedFor: profile?.name || 'Student',
    totalSteps: plan.reduce((sum, m) => sum + m.tasks.length, 0),
    months: plan,
  };
}

/** All task keys for progress calculations. */
export function roadmapTaskKeys(roadmap) {
  return roadmap.months.flatMap((m) => m.tasks.map((t) => t.key));
}

