import { describe, expect, it } from 'vitest';
import { canExport, hasCatalog, parseDescription, snapshotQuote, totals, TRIAL_DAYS, TRIAL_PDFS, type Quote } from './domain';
const services = [{ id: 'f', name: 'Pose de faïence', unit: 'm²', price: 40 }, { id: 'p', name: 'Peinture', unit: 'm²', price: 20 }];
describe('Règles Batipilot de démonstration', () => {
  it('accorde 7 jours et 7 PDF au total, pas par jour', () => { expect(TRIAL_DAYS).toBe(7); expect(TRIAL_PDFS).toBe(7); expect(canExport('trial', 6, false)).toBe(true); expect(canExport('trial', 7, false)).toBe(false); });
  it('permet de retélécharger un document sans consommer un autre PDF', () => { expect(canExport('trial', 7, false, true)).toBe(true); });
  it('bloque les exports quand l’essai est expiré', () => { expect(canExport('trial', 0, true)).toBe(false); expect(canExport('trial', 1, true, true)).toBe(false); });
  it('exige une prestation et un prix valide pour permettre les actions du chat', () => { expect(hasCatalog([])).toBe(false); expect(hasCatalog([{ ...services[0]!, price: 0 }])).toBe(false); expect(hasCatalog([{ ...services[0]!, name: '' }])).toBe(false); expect(hasCatalog(services)).toBe(true); });
  it('calcule les 24 m² de faïence et les 24 m² de peinture avec les tarifs saisis', () => { const result = parseDescription('Je souhaite poser 24 m² de faïence et réaliser 24 m² de peinture dans une chambre.', services); expect(result.lines).toHaveLength(2); expect(result.lines.map(l => l.quantity)).toEqual([24, 24]); expect(totals(result.lines, 20)).toEqual({ ht: 1440, vat: 288, ttc: 1728 }); });
  it('ne remplace pas les quantités manquantes par une valeur inventée', () => { const result = parseDescription('Je souhaite réaliser la peinture.', services); expect(result.lines).toHaveLength(0); expect(result.missing).toEqual(['Peinture']); });
  it('n’utilise pas de prix absent du catalogue', () => { expect(parseDescription('24 m² de plomberie', services).lines).toHaveLength(0); });
  it('garde les prix des devis validés après une modification du catalogue', () => { const lines = parseDescription('24 m² de peinture', services).lines; const q: Quote = { id: 'q', number: 'D-001', title: 'Chambre', client: 'Client test', lines, tax: 20, status: 'Brouillon', exported: false, date: '29/12/2026' }; const snapshot = snapshotQuote(q); lines[0]!.price = 99; expect(snapshot.lines[0]?.price).toBe(20); expect(snapshot.status).toBe('Validé'); });
  it('arrondit les montants financiers au centime', () => { expect(totals([{ id: 'x', name: 'Prestation test', unit: 'm²', price: 10.15, quantity: 3 }], 20)).toEqual({ ht: 30.45, vat: 6.09, ttc: 36.54 }); });
});
it('fige aussi les paramètres entreprise du document validé', () => {
 const profile = { name: 'Test', company: 'Entreprise test', email: 'test@example.fr', address: '', siret: '', tax: 20 };
 const q: Quote = { id: 'q', number: 'D-001', title: 'Chambre', client: 'Client test', lines: [], tax: 20, status: 'Brouillon', exported: false, date: '29/12/2026' };
 const snapshot = snapshotQuote(q, profile); profile.company = 'Nouvelle entreprise'; expect(snapshot.companySnapshot?.company).toBe('Entreprise test');
});
