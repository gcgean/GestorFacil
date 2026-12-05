import Image from 'next/image';
import Link from 'next/link';
import {MessageSquare,ChartNoAxesCombined,Megaphone,Workflow,ChartPie,Globe,Check,ShieldCheck,Sparkles} from 'lucide-react';
import {solutions} from '@/config/solutions';
import {pricing,faq,steps} from '@/config/site';
export const solutionIcons = {
  service: MessageSquare,
  sales: ChartNoAxesCombined,
  marketing: Megaphone,
  processes: Workflow,
  management: ChartPie,
  presence: Globe,
};

export function Photo({name, alt, priority = false, sizes = '(max-width: 768px) 100vw, 50vw'}: {
  name: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) {
  return <Image src={`/images/${name}.webp`} alt={alt} fill sizes={sizes} priority={priority} className="photo" />;
}

export function Solutions() {
  return <div className="solution-grid">{solutions.map(solution => {
    const Icon = solutionIcons[solution.category];
    const href = `/solucoes/${solution.id}`;
    return <article className="solution-card" key={solution.id}>
      <Link href={href} tabIndex={-1} aria-hidden="true">
        <div className="solution-photo">
          <Photo name={solution.image} alt="" sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 950px) 50vw, (max-width: 1360px) 33vw, 415px" />
        </div>
      </Link>
      <div className="solution-body">
        <span className="icon-box" aria-hidden="true"><Icon size={24} /></span>
        <h3><Link href={href}>{solution.name}</Link></h3>
        <p>{solution.short}</p>
        <Link className="text-link" href={href} aria-label={`Conheça a solução de ${solution.name}`}>Conheça a solução</Link>
      </div>
    </article>;
  })}</div>;
}
export function Process(){return <div className="process-grid">{steps.map(([title,copy],i)=><article key={title}><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>;}
export function Pricing(){return <><div className="pricing-grid">{pricing.plans.map((p,i)=><article className={`pricing-card ${i===1?'featured':''}`} key={p.name}>{i===1&&<span className="plan-badge">Para conectar sua operação</span>}<h3>{p.name}</h3><p>{p.description}</p><div className="price">{pricing.show?<>{i===2&&<small>A partir de </small>}{p.monthly.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}<small>/mês</small></>:'Sob consulta'}</div><p className="fine">{pricing.show?`Implantação ${i===2?'a partir de ':''}${p.setup.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}`:'Implantação + mensalidade conforme o escopo'}</p><ul className="check-list">{p.features.map(f=><li key={f}><Check size={17}/>{f}</li>)}</ul><Link href="/diagnostico" className={i===1?'button':'button button-outline'}>Avaliar minha empresa</Link></article>)}</div><p className="fine pricing-note">Escopo, limites de uso, integrações e suporte definidos em proposta. Investimento em anúncios, gestão de campanhas e projetos especiais são orçados à parte.</p></>;}
export function FAQ(){return <div className="faq">{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>;}
export function DiagnosticCTA(){return <section className="section"><div className="container diagnostic-feature"><div className="feature-photo"><Photo name="diagnostico" alt="Reunião de trabalho em uma mesa compartilhada, imagem ilustrativa"/><span className="photo-caption">Imagem ilustrativa</span></div><div><span className="eyebrow"><Sparkles size={16}/> UM BOM COMEÇO FAZ DIFERENÇA</span><h2>Descubra o que a IA pode melhorar na sua empresa.</h2><p>Descubra onde sua empresa pode reduzir custos e retrabalho, melhorar a produtividade da equipe e encontrar oportunidades de vendas e lucro.</p><ul className="check-list"><li><Check size={18}/>Personalizado para a sua realidade</li><li><Check size={18}/>Gratuito e sem compromisso</li><li><ShieldCheck size={18}/>Você escolhe se quer receber contato</li></ul><Link href="/diagnostico" className="button">Começar meu diagnóstico gratuito</Link></div></div></section>;}
export function FinalCTA(){return <section className="final-cta"><div className="container"><span className="eyebrow">VAMOS ENCONTRAR O PRÓXIMO PASSO?</span><h2>Sua empresa não precisa continuar perdendo tempo com processos que podem ser melhorados.</h2><Link className="button" href="/diagnostico">Fazer diagnóstico gratuito</Link><p>Uma conversa sobre desafios reais. Sem compromisso de contratação.</p></div></section>;}
