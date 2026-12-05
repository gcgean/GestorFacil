import { profile, branches, intent, categoryFor, secondaryQuestions, type Answers, type Question } from '@/config/questionnaire';

function answered(questions: Question[], answers: Answers) {
  return questions.filter(q => !q.optional && (!q.when || q.when(answers))).every(q => {
    const value = answers[q.id];
    return typeof value === 'string' && value.trim().length > 0 && (!q.options || q.options.includes(value));
  });
}

export function resumeStage(answers: Answers) {
  if (!answered(profile, answers)) return 1;
  if (!Array.isArray(answers.pain_areas) || !answers.pain_areas.includes(String(answers.primary_pain))) return 2;
  if (!answered([...branches[categoryFor(String(answers.primary_pain))], ...secondaryQuestions(answers)], answers)) return 3;
  if (!answered(intent, answers)) return 4;
  return 5;
}
