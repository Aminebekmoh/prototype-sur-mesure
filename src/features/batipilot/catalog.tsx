import { useState } from 'react';
import { Plus, Trash2, Check, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useDemo } from './store';
import { Choice } from './controls';
import type { Service } from './domain';
export function Catalog({ onDone, onboarding = false }: { onDone: () => void; onboarding?: boolean }) {
  const d = useDemo();
  const [rows, setRows] = useState<Array<{ id: string; name: string; unit: string; price: string }>>(() => d.services.length ? d.services.map(s => ({ ...s, price: String(s.price) })) : [{ id: 'first', name: '', unit: 'm²', price: '' }]);
  const [error, setError] = useState('');
  function save() {
    if (!rows.length || rows.some(r => !r.name.trim() || !r.price.trim() || !Number.isFinite(Number(r.price.replace(',', '.'))) || Number(r.price.replace(',', '.')) <= 0)) { setError('Renseignez une prestation et un tarif supérieur à zéro sur chaque ligne.'); return; }
    const result: Service[] = rows.map(r => ({ ...r, name: r.name.trim(), price: Number(r.price.replace(',', '.')) }));
    d.setServices(result); toast.success('Votre catalogue est enregistré.'); onDone();
  }
  const update = (id: string, key: 'name' | 'price' | 'unit', value: string) => setRows(old => old.map(r => r.id === id ? { ...r, [key]: value } : r));
  return <div className="catalog-content"><div className="notice"><Check size={18}/><p>Les devis utilisent uniquement <strong>vos tarifs</strong>. Aucun prix n’est inventé.</p></div>
    <div className="catalog-labels"><span>Prestation</span><span>Unité</span><span>Tarif HT</span><span/></div>
    <div className="catalog-rows">{rows.map((r, index) => <div className="catalog-row" key={r.id}><input aria-label={`Prestation ${index + 1}`} placeholder="Ex. Pose de faïence" value={r.name} onChange={e => update(r.id, 'name', e.target.value)}/><Choice label={`Unité ${index + 1}`} value={r.unit} options={['m²', 'ml', 'unité', 'heure', 'forfait']} onChange={s => update(r.id, 'unit', s)}/><div className="price-input"><input aria-label={`Tarif HT ${index + 1}`} inputMode="decimal" placeholder="0,00" value={r.price} onChange={e => update(r.id, 'price', e.target.value)}/><span>€</span></div><button className="icon-button" aria-label={`Supprimer la prestation ${index + 1}`} onClick={() => setRows(old => old.filter(s => s.id !== r.id))}><Trash2 size={17}/></button></div>)}</div>
    <Button variant="outline" onClick={() => setRows(old => [...old, { id: crypto.randomUUID(), name: '', unit: 'm²', price: '' }])}><Plus/>Ajouter une prestation</Button>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="modal-actions"><Button variant="ghost" onClick={() => { if (!d.services.length) { d.addEmail('Rappel : renseignez vos prestations et vos tarifs pour créer votre premier devis.'); toast.info('Rappel par email simulé. Retrouvez-le dans votre compte.'); } onDone(); }}><Mail/>{onboarding ? 'Remplir plus tard' : 'Annuler'}</Button><Button className="white-button" onClick={save}>Enregistrer mes tarifs <Check/></Button></div>
  </div>;
}
