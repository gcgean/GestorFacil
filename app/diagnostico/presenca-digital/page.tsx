import type { Metadata } from 'next';
import { PresenceAssessment } from '@/components/PresenceAssessment';

export const metadata: Metadata = {
  title: 'Diagnóstico gratuito de presença digital',
  description: 'Avalie posicionamento, site, Google, Instagram e WhatsApp e receba um plano de ação. Sem cadastro.',
  alternates: { canonical: '/diagnostico/presenca-digital' },
};

export default function Page() {
  return <PresenceAssessment />;
}
