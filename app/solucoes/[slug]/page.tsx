import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { solutions } from '@/config/solutions';
import { institutionalOnly } from '@/config/publication';
import { Photo, Process, FAQ } from '@/components/Marketing';

export function generateStaticParams() {
  return solutions.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find(({ id }) => id === slug);
  return { title: solution?.name, description: solution?.short, alternates: { canonical: `/solucoes/${slug}` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find(({ id }) => id === slug);
  if (!solution) notFound();

  const channels = 'channels' in solution ? solution.channels : null;
  const explainProject = institutionalOnly && channels !== null;
  const nextStep = explainProject ? '/como-funciona' : `/diagnostico?dor=${solution.category}`;

  return <>
    <section className="solution-hero dark-section">
      <div className="container split">
        <div>
          <Link href="/solucoes" className="breadcrumb">Todas as soluções / {solution.name}</Link>
          <span className="eyebrow">{solution.name.toUpperCase()}</span>
          <h1>{solution.headline}</h1>
          <p>{solution.short}</p>
          <Link href={nextStep} className="button">
            {explainProject ? 'Veja como funciona o projeto' : 'Avaliar esta oportunidade'}
          </Link>
        </div>
        <div className="feature-photo">
          <Photo name={solution.image} alt={channels ? 'Pessoa usando o celular ao lado de um notebook' : `${solution.name}: contexto de trabalho ilustrativo`} priority />
          <span className="photo-caption">Imagem ilustrativa</span>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container split">
        <div>
          <span className="eyebrow">DO PROBLEMA À POSSIBILIDADE</span>
          <h2>{solution.pain}?</h2>
          <p>{channels
            ? 'Definimos o que sua empresa oferece, a quem atende e por que o cliente deve escolhê-la. Site e perfis passam a apresentar informações coerentes, com um caminho claro da pesquisa ao atendimento.'
            : 'O primeiro passo é entender como isso acontece na sua empresa. Com um processo claro, podemos avaliar melhorias e definir o que vale a pena implantar.'}</p>
        </div>
        <div className="info-panel">
          <h3>O que pode ser implantado</h3>
          <ul className="check-list">{solution.applications.map(item => <li key={item}><Check size={20} aria-hidden="true" />{item}</li>)}</ul>
          <p className="fine">A validar: {solution.confirm} Os benefícios dependem do contexto e não representam garantia de resultado.</p>
        </div>
      </div>
    </section>
    {channels && <section className="section surface">
      <div className="container">
        <h2>Como organizamos seus canais</h2>
        <div className="values-grid">{channels.map(([name, description]) => <article className="info-panel" key={name}>
          <h3>{name}</h3><p>{description}</p>
        </article>)}</div>
      </div>
    </section>}
    <section className="section dark-section"><div className="container"><h2>Um processo claro, em quatro etapas.</h2><Process /></div></section>
    <section className="section"><div className="container narrow"><h2>Dúvidas frequentes</h2><FAQ />
      <Link className="button" href={nextStep}>{explainProject ? 'Entenda as etapas do projeto' : 'Começar meu diagnóstico'}</Link>
    </div></section>
  </>;
}
