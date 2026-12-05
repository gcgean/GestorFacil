import {DiagnosticWizard} from '@/components/DiagnosticWizard';
import {institutionalOnly} from '@/config/publication';
import Link from 'next/link';
export const metadata={title:'Diagnóstico empresarial gratuito',description:'Descubra oportunidades de melhoria para sua empresa com um diagnóstico personalizado.',alternates:{canonical:'/diagnostico'}};
export default function Page() {
  if (!institutionalOnly) return <DiagnosticWizard />;

  return <section className="section container diagnostic-entry">
    <h1>Diagnóstico empresarial</h1>
    <p>O diagnóstico online está em preparação. Conheça nossas soluções para reduzir custos, organizar processos e melhorar a eficiência da sua operação.</p>
    <Link href="/solucoes" className="button">Conhecer soluções</Link>
  </section>;
}
