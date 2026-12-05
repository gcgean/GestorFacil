import { activeQuestions, categoryFor, type Answers } from '@/config/questionnaire';
import { solutions } from '@/config/solutions';

export function analyze(a: Answers) {
  const category = categoryFor(String(a.primary_pain));
  const solution = solutions.find(s => s.category === category);
  const facts = activeQuestions(a).filter(q => a[q.id] && q.options).map(q => `${q.label} ${a[q.id]}`);
  const opportunities: { title: string; description: string; basis: string }[] = (solution?.applications || ['Mapear o problema e seu impacto na rotina', 'Identificar os dados e processos envolvidos', 'Avaliar alternativas com um especialista']).map(title => ({
    title,
    description: 'Avaliar a aplicação à sua rotina antes de definir escopo, prazo ou investimento.',
    basis: `Prioridade relatada: ${a.primary_pain}.`,
  }));
  if (category === 'processes') {
    opportunities[0] = { title: 'Reduzir retrabalho e modernizar a rotina', description: 'Mapear as etapas da atividade, padronizar o trabalho e avaliar a eliminação de redigitação e conferências repetidas.', basis: `Atividade informada: ${a.manual_activity}. Padronização: ${a.standardized}.${a.rework_frequency ? ` Retrabalho: ${a.rework_frequency}.` : ''}` };
    opportunities[1] = { title: 'Avaliar a redução de custos de mão de obra operacional', description: 'Comparar as horas de trabalho manual com o custo da automação. Avaliar redução de horas extras, realocação da equipe e menor necessidade de trabalho repetitivo, sem presumir cortes de funcionários.', basis: `Tempo semanal relatado: ${a.weekly_hours}. Pessoas envolvidas: ${a.people_involved}.${a.cost_pressure ? ` Maior peso informado: ${a.cost_pressure}.` : ''}` };
    opportunities[2] = { title: 'Medir eficiência e impacto no lucro', description: 'Acompanhar custo por tarefa, tempo de execução e erros antes e depois. Calcular economia líquida considerando implantação, mensalidade e manutenção.', basis: `Prioridade relatada: ${a.primary_pain}. Não foram informados custos suficientes para estimar economia ou lucro.` };
  }
  if (category === 'service' && a.scheduling !== 'Sim') {
    opportunities[2] = { title: 'Organizar a passagem do atendimento para a equipe', description: 'Definir critérios de encaminhamento e registrar o contexto para evitar que o cliente repita informações.', basis: `Necessidade de agendamento informada: ${a.scheduling}.` };
  }
  return {
    status: 'rule_based' as const,
    label: 'Análise inicial baseada nas respostas',
    summary: `Sua prioridade informada é ${String(a.primary_pain).toLowerCase()}. ${category === 'processes' ? 'O foco inicial é avaliar como reduzir custos operacionais e retrabalho e aproveitar melhor as horas da equipe. ' : ''}Esta análise orienta uma conversa sobre melhorias possíveis e precisa de validação humana.`,
    reportedFacts: facts,
    primaryPain: { category, description: String(a.primary_pain) },
    secondaryPains: (a.pain_areas as string[]).filter(p => p !== a.primary_pain).slice(0, 2),
    urgency: String(a.urgency), opportunities,
    recommendedSolutions: solution ? [{ id: solution.id, name: solution.name, reason: solution.short }] : [],
    hypotheses: ['A adequação das soluções e das integrações ainda precisa ser confirmada.'],
    needsConfirmation: [solution?.confirm || 'Natureza do problema, impacto e adequação ao catálogo.', 'Qualidade dos dados, acessos disponíveis e participação da equipe.'],
    nextStep: 'Solicitar conversa com especialista',
  };
}
export type Analysis = ReturnType<typeof analyze>;
