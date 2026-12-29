import { useEffect, useState } from 'react';
import { Check, Download, FileText, Plus, Send, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useDemo } from './store';
import { Choice } from './controls';
import { canExport, money, snapshotQuote, totals, type Quote } from './domain';
import { downloadPdf, makePdf } from './pdf';
export function QuoteEditor({ quoteId }: { quoteId: string }) {
  const d = useDemo(); const quote = d.quotes.find(q => q.id === quoteId);
  const [blob, setBlob] = useState<Blob | null>(null);
  useEffect(() => { let live = true; setBlob(null); if (quote && quote.status !== 'Brouillon') makePdf(quote, quote.companySnapshot ?? d.profile).then(result => { if (live) setBlob(result); }).catch(() => toast.error('Le PDF n’a pas pu être préparé.')); return () => { live = false; }; }, [quote, d.profile]);
  if (!quote) return null;
  const locked = quote.status !== 'Brouillon'; const t = totals(quote.lines, quote.tax);
  const update = (patch: Partial<Quote>) => d.setQuotes(old => old.map(q => q.id === quoteId ? { ...q, ...patch } : q));
  const exportAllowed = canExport(d.plan, d.pdfCount, d.expired, quote.exported);
  return <div className="quote-editor"><div className="document-header"><span className="document-icon"><FileText/></span><div><span className="eyebrow">{quote.number} · {quote.date}</span><h3>{quote.title}</h3></div><span className="status-pill">{quote.status}</span></div>
    {locked && <div className="notice"><Check size={17}/>Devis figé : les tarifs de ce document sont conservés.</div>}
    <div className="field-grid"><label>Nom du chantier<input value={quote.title} disabled={locked} onChange={e => update({ title: e.target.value })}/></label><label>Client<input aria-label="Client du devis" placeholder="Nom du client" value={quote.client} disabled={locked} onChange={e => update({ client: e.target.value })}/></label></div>
    {!locked && d.clients.length > 0 && <Choice label="Choisir un client enregistré" value={d.clients.some(c => c.name === quote.client) ? quote.client : ''} options={d.clients.map(c => c.name)} onChange={name => update({ client: name })}/>}
    <div className="quote-lines">{quote.lines.map((line, i) => <div className="quote-line" key={line.id}><div><strong>{line.name}</strong><span>{money(line.price)} / {line.unit}</span></div><label>Quantité<input aria-label={`Quantité ${i + 1}`} type="number" min="0.01" step="0.01" value={line.quantity} disabled={locked} onChange={e => update({ lines: quote.lines.map(l => l.id === line.id ? { ...l, quantity: Number(e.target.value) } : l) })}/></label><b>{money(line.quantity * line.price)}</b>{!locked && <button className="icon-button" aria-label={`Supprimer la ligne ${i + 1}`} onClick={() => update({ lines: quote.lines.filter(l => l.id !== line.id) })}><Trash2 size={15}/></button>}</div>)}</div>
    {!locked && <div className="add-line"><Choice label="Ajouter une prestation au devis" value="" options={d.services.map(s => s.name)} onChange={name => { const service = d.services.find(s => s.name === name); if (service) update({ lines: [...quote.lines, { ...service, id: crypto.randomUUID(), quantity: 1 }] }); }}/><Plus size={18}/></div>}
    <div className="quote-total"><div><span>Total HT</span><b>{money(t.ht)}</b></div><div><label>TVA (%) <input aria-label="TVA du devis" type="number" min="0" max="100" disabled={locked} value={quote.tax} onChange={e => update({ tax: Number(e.target.value) })}/></label><b>{money(t.vat)}</b></div><div className="grand-total"><span>Total TTC</span><strong>{money(t.ttc)}</strong></div></div>
    {!locked ? <Button className="white-button w-full" onClick={() => { if (!quote.client.trim() || !quote.title.trim() || !quote.lines.length || quote.lines.some(l => l.quantity <= 0 || !Number.isFinite(l.quantity)) || quote.tax < 0 || quote.tax > 100) { toast.error('Renseignez le client, le chantier et des quantités valides.'); return; } d.setQuotes(old => old.map(q => q.id === quote.id ? snapshotQuote(q, d.profile) : q)); toast.success('Devis vérifié et validé.'); }}><Check/>Valider le devis</Button> : <div className="modal-actions"><Button variant="outline" disabled={!blob || !exportAllowed} onClick={() => { if (!blob || !exportAllowed) return; downloadPdf(blob, `Batipilot-devis-${quote.number}.pdf`); if (!quote.exported) { d.setPdfCount(n => n + 1); update({ exported: true }); } toast.success('Votre PDF est téléchargé.'); }}><Download/>{blob ? 'Télécharger le PDF' : 'Préparation du PDF…'}</Button><Button onClick={() => { d.addEmail(`Envoi simulé du devis ${quote.number} à ${quote.client}.`); update({ status: 'Envoyé' }); toast.success('Envoi simulé. Aucun email réel n’a été envoyé.'); }}><Send/>Envoyer (simulation)</Button></div>}
    {!exportAllowed && <p className="form-error">{d.expired ? 'Votre essai a expiré.' : 'Les 7 PDF de votre essai ont été utilisés.'} Les documents existants restent accessibles.</p>}
    <p className="simulation-note">Document de démonstration, non contractuel. Vérifiez toutes les informations avant validation.</p>
  </div>;
}
