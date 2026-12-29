import { useState } from 'react';
import { ArrowRight, Check, ChevronRight, FileText, Mic, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function Offer({ onChoose, onClose, signedIn = false }: { onChoose: (plan: 'trial' | 'paid') => void; onClose: () => void; signedIn?: boolean }) {
  const [annual, setAnnual] = useState(false);
  return <div className="offer-page">
    <header className="offer-header"><span className="wordmark">batipilot<span> IA</span></span><span className="demo-pill">Prototype de démonstration</span><button className="icon-button" aria-label="Fermer l’offre" onClick={onClose}><X size={22} /></button></header>
    <main className="offer-main">
      <div className="offer-topline"><span className="eyebrow">MOINS D’ADMINISTRATIF. PLUS DE CHANTIER.</span><span className="offer-step">Votre nouvel assistant <ChevronRight size={14}/></span></div>
      <div className="offer-actions"><Button className="white-button" size="lg" onClick={() => onChoose('paid')}>Acheter un compte <ArrowRight size={17}/></Button><Button variant="outline" size="lg" onClick={() => onChoose('trial')}>Essayer 7 jours</Button></div>
      <section className="offer-intro"><div className="voice-symbol"><Mic size={27}/></div><h1>Votre voix.<br/>Vos devis. <span>Tout simplement.</span></h1><p>Décrivez votre chantier. Batipilot utilise vos tarifs pour préparer<br className="desktop-break"/> un devis professionnel, prêt à être vérifié et envoyé.</p></section>
      <section className="pricing-panel">
        <div className="pricing-top"><div><span className="eyebrow">BATIPILOT IA</span><h2>Un assistant. Toute votre activité.</h2></div><div className="period-toggle"><button className={!annual ? 'selected' : ''} onClick={() => setAnnual(false)}>Mensuel</button><button className={annual ? 'selected' : ''} onClick={() => setAnnual(true)}>Annuel</button></div></div>
        <div className="price-line"><strong>{annual ? '950' : '99'}<span> €</span></strong><div><span>HT / {annual ? 'an' : 'mois'}</span><small>{annual ? 'Soit 79,17 € HT par mois' : 'Une formule pour les professionnels du BTP'}</small></div>{annual && <span className="saving">238 € d’économie / an</span>}</div>
        <div className="comparison-wrap"><table className="comparison"><thead><tr><th>Ce qui est inclus</th><th>Essai gratuit<span>7 jours</span></th><th>Abonnement<span>{annual ? 'Annuel' : 'Mensuel'}</span></th></tr></thead><tbody>
          <tr><td><Mic size={17}/>Devis à partir de votre voix</td><td><Check/></td><td><Check/></td></tr>
          <tr><td><FileText size={17}/>PDF professionnels</td><td><b>7 PDF au total</b></td><td><span className="quota-pending">Quota à préciser</span></td></tr>
          {['Votre catalogue et vos tarifs', 'Historique de vos conversations', 'Clients, devis et factures', 'Ajout de photos et de PDF'].map(s => <tr key={s}><td>{s}</td><td><Check/></td><td><Check/></td></tr>)}
        </tbody></table></div>
        <div className="pricing-bottom"><span><ShieldCheck size={17}/>Essai sans carte bancaire</span><span>Vos tarifs. Vos documents. Vous gardez la main.</span></div>
      </section>
      <div className="offer-foot"><span><span className="tiny-dot"/> Pensé pour les artisans, sur le chantier comme au bureau.</span><button onClick={onClose}>{signedIn ? 'Retour à mon espace' : 'J’ai déjà un compte'} <ArrowRight size={15}/></button></div>
      <p className="simulation-note">Démonstration uniquement · Aucun paiement ni envoi réel · Les données sont réinitialisées au rechargement.</p>
    </main>
    <footer className="offer-footer"><span>BATIPILOT IA</span><span>Votre métier, au premier plan.</span><span>Prototype interactif</span></footer>
  </div>;
}
