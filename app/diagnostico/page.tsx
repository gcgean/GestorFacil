import {DiagnosticWizard} from '@/components/DiagnosticWizard';
import {institutionalOnly} from '@/config/publication';
import Link from 'next/link';
export const metadata={title:'Diagnóstico empresarial gratuito',description:'Descubra oportunidades de melhoria para sua empresa com um diagnóstico personalizado.',alternates:{canonical:'/diagnostico'}};
export default function Page() {
  if (!institutionalOnly) return <DiagnosticWizard />;

  return <section className="section container diagnostic-entry">
    <h1>Diagnóstico empresarial</h1>
    <p>Comece pela presença digital. Descubra se seus clientes conseguem encontrar a empresa, entender seus serviços e entrar em contato com facilidade.</p>
    <Link href="/diagnostico/presenca-digital" className="button">Avaliar minha presença digital</Link>
    <p className="fine">Gratuito, com resultado imediato e sem cadastro.</p>
  </section>;
}
