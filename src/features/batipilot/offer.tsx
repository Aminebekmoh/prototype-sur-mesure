import { useState } from 'react';
import { ArrowRight, Check, Mic, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
export function Offer({ onChoose, onClose, signedIn = false }: { onChoose: (plan: 'trial' | 'paid') => void; onClose: () => void; signedIn?: boolean }) {
  const [annual, setAnnual] = useState(false);
  return <Dialog open onOpenChange={open => { if (!open) onClose(); }}><DialogContent className="offer-card">
    <div className="offer-card-scroll">
      <section className="offer-card-intro"><div className="offer-mic"><Mic size={28}/></div><DialogTitle>Batipilot IA</DialogTitle><DialogDescription>Votre voix. Vos devis. Tout simplement.</DialogDescription><p>Décrivez votre chantier et préparez un devis professionnel à partir de vos tarifs.</p></section>
      <div className="offer-period" aria-label="Période de l’abonnement"><button aria-pressed={annual} className={annual ? 'selected' : ''} onClick={() => setAnnual(true)}>Annuel</button><button aria-pressed={!annual} className={!annual ? 'selected' : ''} onClick={() => setAnnual(false)}>Mensuel</button></div>
      <div className="offer-comparison"><table><thead><tr><th>Fonctionnalités</th><th>Essai<span>7 jours</span></th><th>{annual ? 'Annuel' : 'Mensuel'}</th></tr></thead><tbody>
          <tr><td>Devis à partir de votre voix</td><td><Check aria-label="Inclus"/></td><td><Check aria-label="Inclus"/></td></tr>
          <tr><td>PDF professionnels</td><td><b>7 PDF au total</b></td><td><span className="quota-pending">Quota à préciser</span></td></tr>
          {['Votre catalogue et vos tarifs', 'Historique de vos conversations', 'Clients, devis et factures', 'Ajout de photos et de PDF'].map(s => <tr key={s}><td>{s}</td><td><Check/></td><td><Check/></td></tr>)}
        </tbody></table></div>
    </div>
    <div className="offer-card-bottom">
      <div className="offer-card-actions"><Button variant="outline" size="lg" onClick={() => onChoose('trial')}>Essayer 7 jours gratuits</Button><Button className="white-button" size="lg" onClick={() => onChoose('paid')}>Acheter un compte <ArrowRight size={17}/></Button></div>
      <p className="offer-card-price">{annual ? '950 € HT / an' : '99 € HT / mois'}{annual && <span>Soit 79,17 € HT par mois</span>}</p>
      <p className="offer-card-assurance"><ShieldCheck size={14}/>Essai sans carte bancaire · 7 PDF au total</p>
      <button className="offer-account-link" onClick={onClose}>{signedIn ? 'Retour à mon espace' : 'J’ai déjà un compte'}</button>
      <p className="simulation-note">Aucun paiement ni envoi réel · Données réinitialisées au rechargement.</p>
    </div>
  </DialogContent></Dialog>;
}
