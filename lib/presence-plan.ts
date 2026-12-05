import { assessmentStages, visibleQuestions, type AssessmentAnswers } from '../config/presence-assessment';

export function buildPresencePlan(answers: AssessmentAnswers) {
  const urgency = { ready: 0, excluded: 0, partial: 1, unknown: 2, missing: 3 };

  const areas = assessmentStages.map(stage => {
    const responses = visibleQuestions(stage, answers).flatMap(question => {
      const option = question.options.find(item => item.id === answers[question.id]);
      return option ? [{ question, option }] : [];
    });
    const recommendations = responses
      .filter(({ option }) => urgency[option.level] > 0)
      .map(({ question, option }) => ({
        question: question.label,
        answer: option.label,
        action: option.action ?? question.action,
        priority: urgency[option.level],
      }))
      .sort((a, b) => b.priority - a.priority);
    const excluded = responses.find(({ option }) => option.level === 'excluded');
    const priority = recommendations[0]?.priority ?? 0;

    return {
      id: stage.id,
      title: stage.title,
      excluded: excluded?.option.label,
      priority,
      recommendations,
      status: excluded ? 'Fora do escopo' : priority >= 3 ? 'Prioridade' : priority > 0 ? 'Vale revisar' : 'Bem encaminhado',
    };
  });

  const priorities = areas.filter(area => area.priority > 0)
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 3)
    .map(area => ({ id: area.id, title: area.title, ...area.recommendations[0] }));

  return { areas, priorities };
}
