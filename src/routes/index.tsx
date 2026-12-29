import { createFileRoute } from '@tanstack/react-router';
import { BatipilotApp } from '@/features/batipilot/app';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Batipilot IA — Vos devis, simplement' },
    { name: 'description', content: 'Décrivez votre chantier et créez votre devis professionnel. Prototype de démonstration Batipilot IA.' },
    { property: 'og:title', content: 'Batipilot IA — Vos devis, simplement' },
    { property: 'og:description', content: 'Votre assistant pour les devis et la gestion de votre activité du bâtiment.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: BatipilotApp,
});
