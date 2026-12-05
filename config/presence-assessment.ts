type Level = 'ready' | 'partial' | 'missing' | 'unknown' | 'excluded';

export type AssessmentOption = {
  id: string;
  label: string;
  level: Level;
  action?: string;
};

export type AssessmentQuestion = {
  id: string;
  label: string;
  help?: string;
  options: readonly AssessmentOption[];
  action: string;
  when?: { question: string; options: readonly string[] };
};

type AssessmentStage = {
  id: string;
  title: string;
  questions: readonly AssessmentQuestion[];
};

const basicOptions = [
  { id: 'yes', label: 'Sim', level: 'ready' },
  { id: 'partly', label: 'Em parte', level: 'partial' },
  { id: 'no', label: 'Ainda não', level: 'missing' },
  { id: 'unknown', label: 'Não sei', level: 'unknown' },
] as const;

export const assessmentStages: readonly AssessmentStage[] = [
  {
    id: 'positioning', title: 'Posicionamento', questions: [
      {
        id: 'offer', label: 'Está claro o que sua empresa oferece e para quem?',
        help: 'Pense se um cliente novo entenderia o que você faz, quem você atende e por que escolher sua empresa.',
        options: basicOptions,
        action: 'Escreva em uma frase o que você oferece, para qual público e qual problema resolve. Use essa frase como base para a capa do site e as descrições dos perfis.',
      },
      {
        id: 'details', label: 'Nome, telefone e horários estão atualizados nos canais que você usa?',
        options: basicOptions,
        action: 'Reúna em um só lugar nome comercial, telefone, horários e endereço ou área atendida. Confira esses dados nos canais que você já publica.',
      },
    ],
  },
  {
    id: 'website', title: 'Site da empresa', questions: [
      {
        id: 'site', label: 'Como está o site da sua empresa hoje?',
        options: [
          { id: 'current', label: 'Tenho um site atualizado', level: 'ready' },
          { id: 'outdated', label: 'Tenho um site, mas precisa melhorar', level: 'partial' },
          { id: 'none', label: 'Ainda não tenho site', level: 'missing', action: 'Comece com uma página em domínio próprio. Mostre os serviços principais, a área atendida e um botão de contato.' },
          { id: 'unknown', label: 'Não sei avaliar', level: 'unknown', action: 'Confirme se a empresa tem domínio e acesso ao site. Abra a página no celular e confira se os serviços e o contato estão fáceis de achar.' },
        ],
        action: 'Atualize primeiro as páginas dos serviços mais procurados. Confira se carregam bem no celular e se as informações estão corretas.',
      },
      {
        id: 'site_contact', label: 'É fácil entender seus serviços e entrar em contato pelo celular?',
        help: 'Pense em alguém que abre seu site pela primeira vez.',
        options: basicOptions,
        action: 'Abra o site no celular como se fosse um cliente. Teste o botão de WhatsApp, telefone ou orçamento e corrija qualquer etapa que dificulte o contato.',
        when: { question: 'site', options: ['current', 'outdated'] },
      },
    ],
  },
  {
    id: 'google', title: 'Google e Maps', questions: [
      {
        id: 'in_person', label: 'Sua empresa atende clientes pessoalmente?',
        help: 'Considere loja, escritório, consultório ou atendimento presencial no endereço do cliente.',
        options: [
          { id: 'yes', label: 'Sim, no meu espaço ou no endereço do cliente', level: 'ready' },
          { id: 'online', label: 'Não, meu atendimento é exclusivamente online', level: 'excluded' },
          { id: 'unknown', label: 'Não sei como meu atendimento se enquadra', level: 'unknown' },
        ],
        action: 'Confira se seu modelo de atendimento atende aos requisitos oficiais do Perfil da Empresa no Google antes de tentar criar ou reivindicar um perfil.',
      },
      {
        id: 'google_profile', label: 'Como está seu Perfil da Empresa no Google?',
        help: 'É o antigo Google Meu Negócio, que pode aparecer na Pesquisa e no Google Maps.',
        options: [
          { id: 'current', label: 'Verificado e com informações atualizadas', level: 'ready' },
          { id: 'partial', label: 'Existe, mas está desatualizado ou falta verificar', level: 'partial' },
          { id: 'none', label: 'Ainda não tenho perfil', level: 'missing', action: 'Busque sua empresa no Maps antes de criar um perfil. Se já existir uma ficha, verifique como solicitar o acesso e evite duplicatas.' },
          { id: 'unknown', label: 'Não sei', level: 'unknown', action: 'Pesquise o nome da empresa e a cidade no Google Maps. Confira se existe uma ficha e quem tem acesso para administrá-la.' },
        ],
        action: 'Confira a verificação e atualize categoria, horários, serviços, fotos e área atendida. Defina quem acompanha dúvidas e avaliações.',
        when: { question: 'in_person', options: ['yes'] },
      },
    ],
  },
  {
    id: 'instagram', title: 'Instagram', questions: [
      {
        id: 'instagram_profile', label: 'A empresa usa o Instagram para apresentar seus serviços?',
        options: [
          { id: 'active', label: 'Sim, já uso um perfil da empresa', level: 'ready' },
          { id: 'starting', label: 'Ainda não, mas quero começar ou organizar o perfil', level: 'missing' },
          { id: 'excluded', label: 'Instagram não é prioridade para meu negócio', level: 'excluded' },
        ],
        action: 'Prepare um perfil da empresa com nome fácil de reconhecer, uma bio que explique os serviços e um link para o canal de atendimento.',
      },
      {
        id: 'instagram_clarity', label: 'O perfil mostra o que você faz e como falar com a empresa?',
        help: 'Confira bio, link de contato, destaques e publicações que apresentam seus serviços.',
        options: basicOptions,
        action: 'Revise a bio, teste o link de contato e organize destaques de serviços, dúvidas frequentes e exemplos de trabalho que você possa publicar.',
        when: { question: 'instagram_profile', options: ['active'] },
      },
    ],
  },
  {
    id: 'whatsapp', title: 'WhatsApp Business', questions: [
      {
        id: 'whatsapp_profile', label: 'Como sua empresa usa o WhatsApp para atender?',
        options: [
          { id: 'business', label: 'Já uso o WhatsApp Business', level: 'ready' },
          { id: 'personal', label: 'Atendo pelo WhatsApp comum', level: 'partial', action: 'Avalie configurar o WhatsApp Business para o número comercial. Antes de migrar, confirme a estratégia de backup e o acesso ao número.' },
          { id: 'starting', label: 'Ainda não uso, mas quero começar', level: 'missing' },
          { id: 'excluded', label: 'Atendo por outros canais e não pretendo usar WhatsApp', level: 'excluded' },
        ],
        action: 'Defina um número comercial, configure o perfil no WhatsApp Business e teste o link de atendimento antes de divulgar.',
      },
      {
        id: 'whatsapp_routine', label: 'Seu atendimento está organizado para quem chama pela primeira vez?',
        help: 'Pense em perfil atualizado, horário de atendimento, respostas rápidas e acompanhamento das conversas.',
        options: basicOptions,
        action: 'Atualize o perfil e os horários, prepare respostas para as dúvidas mais comuns e defina como acompanhar conversas que ainda aguardam retorno.',
        when: { question: 'whatsapp_profile', options: ['business'] },
      },
    ],
  },
  {
    id: 'measurement', title: 'Acompanhamento', questions: [
      {
        id: 'source', label: 'Você sabe de onde vieram seus últimos contatos comerciais?',
        help: 'Por exemplo, Google, Instagram, site ou indicação.',
        options: basicOptions,
        action: 'Anote de onde veio cada novo contato. Compare semanalmente quais canais geraram conversas e pedidos de orçamento.',
      },
      {
        id: 'followup', label: 'Você acompanha quantos contatos viram orçamento ou venda?',
        options: basicOptions,
        action: 'Crie um controle simples com canal, data, pedido, situação e próxima ação. Compare contatos, orçamentos e vendas por canal.',
      },
    ],
  },
];

export type AssessmentAnswers = Record<string, string>;

export function visibleQuestions(stage: AssessmentStage, answers: AssessmentAnswers) {
  return stage.questions.filter(question => !question.when || question.when.options.includes(answers[question.when.question]));
}

export function visibleAnswers(answers: AssessmentAnswers): AssessmentAnswers {
  return Object.fromEntries(assessmentStages.flatMap(stage => visibleQuestions(stage, answers))
    .filter(question => question.options.some(option => option.id === answers[question.id]))
    .map(question => [question.id, answers[question.id]]));
}
