export type Service = { id: string; name: string; unit: string; price: number };
export type Line = { id: string; name: string; unit: string; price: number; quantity: number };
export type Client = { id: string; name: string; email: string; address: string };
export type Profile = { name: string; email: string; company: string; address: string; siret: string; tax: number };
export type Quote = { id: string; number: string; title: string; client: string; lines: Line[]; tax: number; status: 'Brouillon' | 'Validé' | 'Envoyé' | 'Accepté'; exported: boolean; date: string; companySnapshot?: Profile };
export type Message = { id: string; role: 'user' | 'assistant'; text: string; attachments?: string[]; quoteId?: string };
export type Conversation = { id: string; title: string; messages: Message[] };
export type Invoice = { id: string; number: string; quoteId: string; client: string; amount: number; paid: boolean };
export const TRIAL_DAYS = 7;
export const TRIAL_PDFS = 7;
export const money = (n: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(n);
export const round = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
export function totals(lines: Line[], tax: number) {
  const ht = round(lines.reduce((sum, l) => sum + round(l.quantity * l.price), 0));
  const vat = round(ht * tax / 100);
  return { ht, vat, ttc: round(ht + vat) };
}
export function hasCatalog(services: Service[]) {
  return services.some(s => s.name.trim().length > 0 && Number.isFinite(s.price) && s.price > 0);
}
export function canExport(plan: 'trial' | 'paid', count: number, expired: boolean, alreadyExported = false) {
  if (plan === 'paid') return !expired; // Paid quota deliberately unspecified in this prototype.
  return !expired && (alreadyExported || count < TRIAL_PDFS);
}
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// Deterministic demo parser, not an AI integration. Unknown quantities/prices are never guessed.
export function parseDescription(text: string, services: Service[]): { lines: Line[]; missing: string[] } {
  const clean = normalize(text);
  const chunks = clean.split(/[,;\n]|\bet\b/).map(s => s.trim());
  const lines: Line[] = [];
  const missing: string[] = [];
  for (const service of services) {
    const words = normalize(service.name).split(/\s+/).filter(w => w.length > 3 && !['pose', 'travaux', 'realisation'].includes(w));
    const found = chunks.find(c => words.some(w => c.includes(w)));
    if (!found) continue;
    const local = found.match(/(\d+(?:[.,]\d+)?)\s*(?:m²|m2|metres?\s*carres?|mètres?\s*carrés?|ml|heures?|unites?)/);
    const shared = clean.match(/(\d+(?:[.,]\d+)?)\s*(?:m²|m2|metres?\s*carres?)/);
    const qty = local ?? (chunks.length === 1 ? shared : null);
    if (!qty?.[1] || Number(qty[1].replace(',', '.')) <= 0) { missing.push(service.name); continue; }
    lines.push({ ...service, quantity: Number(qty[1].replace(',', '.')) });
  }
  return { lines, missing };
}
export function snapshotQuote(quote: Quote, profile?: Profile): Quote {
  return { ...quote, lines: quote.lines.map(l => ({ ...l })), status: 'Validé', ...(profile ? { companySnapshot: { ...profile } } : {}) };
}
