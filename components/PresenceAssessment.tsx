'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ClipboardCheck, Globe, ShieldCheck } from 'lucide-react';
import { assessmentStages, visibleAnswers, visibleQuestions, type AssessmentAnswers } from '@/config/presence-assessment';
import { buildPresencePlan } from '@/lib/presence-plan';

function AssessmentResults({ answers, edit, reset }: { answers: AssessmentAnswers; edit: (step: number) => void; reset: () => void }) {
  const { areas, priorities } = buildPresencePlan(answers);

  return <>
    <p className="assessment-lead">Use esta avaliação para decidir o que corrigir primeiro e o que vale acompanhar.</p>
    <section className="assessment-priorities" aria-labelledby="priority-title">
      <h2 id="priority-title">Por onde começar</h2>
      {priorities.length > 0 ? <ol>{priorities.map(item => <li key={item.id}>
        <h3>{item.title}</h3>
        <p>{item.action}</p>
        <p className="fine">Sua resposta: {item.answer}.</p>
      </li>)}</ol> : <p>As áreas avaliadas já têm uma boa base. Revise periodicamente os dados de contato e continue acompanhando quais canais geram pedidos e vendas.</p>}
    </section>
    <section className="assessment-breakdown" aria-labelledby="areas-title">
      <h2 id="areas-title">Resultado por área</h2>
      {areas.map((area, index) => <details key={area.id}>
        <summary>{area.title}<span>{area.status}</span></summary>
        <div className="assessment-area">
          {area.excluded && <p>{area.excluded}.</p>}
          {area.priority > 0 && <ul>{area.recommendations.map(item => <li key={item.question}>{item.action}</li>)}</ul>}
          {!area.excluded && area.priority === 0 && <p>Suas respostas indicam que esta área está bem encaminhada. Continue revisando as informações quando a operação mudar.</p>}
          <button type="button" className="text-link assessment-text-button" onClick={() => edit(index)}>Rever respostas<span className="assessment-sr-only"> de {area.title}</span></button>
        </div>
      </details>)}
    </section>
    <div className="assessment-actions assessment-result-actions">
      <Link href="/solucoes/presenca-digital" className="button">Conhecer a solução</Link>
      <button type="button" className="button button-outline" onClick={reset}>Recomeçar diagnóstico</button>
    </div>
    <p className="fine">A avaliação usa as respostas desta página. Ela não consulta seus perfis ou suas contas.</p>
  </>;
}

export function PresenceAssessment() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const total = assessmentStages.length;
  const stage = assessmentStages[step];
  const finished = step === total;

  useEffect(() => {
    if (step < 0 && !started.current) return;
    started.current = true;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [step]);

  function reset() {
    setAnswers({});
    setStep(-1);
  }

  if (step < 0) return <section className="diagnostic-entry container assessment-intro">
    <span className="large-icon"><Globe aria-hidden="true" /></span>
    <span className="eyebrow">PRESENÇA DIGITAL</span>
    <h1 ref={heading} tabIndex={-1}>Como sua empresa aparece na internet?</h1>
    <p>Veja onde melhorar seu posicionamento, site, Google, Instagram e WhatsApp. Ao final, receba um plano com ações para começar.</p>
    <div className="entry-perks"><span><Check aria-hidden="true" size={18} /> Aproximadamente 3 minutos</span><span><ShieldCheck aria-hidden="true" size={18} /> Sem cadastro</span></div>
    <button className="button" type="button" onClick={() => setStep(0)}>Começar diagnóstico <ArrowRight size={18} aria-hidden="true" /></button>
    <p className="fine">Você pode voltar e ajustar as respostas antes de ver o resultado. Tudo fica nesta página durante o preenchimento.</p>
  </section>;

  const questions = stage ? visibleQuestions(stage, answers) : [];

  return <section className="assessment container">
    <div className="assessment-panel">
      {finished ? <>
        <div className="assessment-result-mark"><ClipboardCheck size={24} aria-hidden="true" /> DIAGNÓSTICO CONCLUÍDO</div>
        <h1 ref={heading} tabIndex={-1}>Seu plano de presença digital</h1>
        <AssessmentResults answers={answers} edit={setStep} reset={reset} />
      </> : <>
        <div className="assessment-progress">
          <p id="presence-progress">Etapa {step + 1} de {total}</p>
          <progress value={step + 1} max={total} aria-labelledby="presence-progress" />
        </div>
        <h1 ref={heading} tabIndex={-1}>{stage.title}</h1>
        <form onSubmit={event => {
          event.preventDefault();
          setStep(step + 1);
        }}>
          {questions.map(question => <fieldset className="question assessment-question" key={question.id} aria-describedby={question.help ? `${question.id}-help` : undefined}>
            <legend>{question.label}</legend>
            {question.help && <p className="assessment-help" id={`${question.id}-help`}>{question.help}</p>}
            <div className="assessment-options">{question.options.map(option => <label className={`option${answers[question.id] === option.id ? ' selected' : ''}`} key={option.id}>
              <input type="radio" name={question.id} value={option.id} checked={answers[question.id] === option.id} required
                onChange={() => setAnswers(previous => visibleAnswers({ ...previous, [question.id]: option.id }))} />
              <span>{option.label}</span>
            </label>)}</div>
          </fieldset>)}
          <div className="assessment-actions">
            <button className="button button-outline" type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={18} aria-hidden="true" /> Voltar</button>
            <button className="button" type="submit">{step === total - 1 ? 'Ver meu resultado' : 'Continuar'} <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </form>
      </>}
    </div>
  </section>;
}
