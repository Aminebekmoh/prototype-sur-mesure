import type { Profile, Quote } from './domain';
import { totals } from './domain';
export async function makePdf(quote: Quote, profile: Profile): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();
  const number = (n: number) => `${n.toFixed(2).replace('.', ',')} EUR`;
  const drawHeader = () => { doc.setFillColor(29, 29, 29); doc.rect(0, 0, 210, 43, 'F'); doc.setTextColor(255, 255, 255); doc.setFontSize(23); doc.text('BATIPILOT IA', 16, 21); doc.setFontSize(9); doc.text('DOCUMENT DE DEMONSTRATION - NON CONTRACTUEL', 16, 32); doc.setTextColor(30, 30, 30); };
  drawHeader();
  doc.setFontSize(19); doc.text(`DEVIS ${quote.number}`, 16, 60);
  doc.setFontSize(10); doc.text(`Date : ${quote.date}`, 16, 69);
  doc.setFontSize(11); doc.text(doc.splitTextToSize(profile.company || 'Entreprise à renseigner', 85), 16, 83);
  doc.setFontSize(9); doc.text(doc.splitTextToSize([profile.address, profile.siret ? `SIRET : ${profile.siret}` : '', profile.email].filter(Boolean).join('\n'), 85), 16, 91);
  doc.setFontSize(10); doc.text('CLIENT', 118, 83); doc.text(doc.splitTextToSize(quote.client || 'Client à renseigner', 75), 118, 92);
  doc.setFontSize(12); doc.text(doc.splitTextToSize(quote.title, 176).slice(0, 2), 16, 118);
  let y = 137;
  const tableHeader = () => { doc.setFillColor(239, 242, 247); doc.rect(16, y - 7, 178, 12, 'F'); doc.setFontSize(9); doc.text('PRESTATION', 19, y); doc.text('QTE', 120, y); doc.text('PU HT', 149, y, { align: 'right' }); doc.text('TOTAL HT', 191, y, { align: 'right' }); y += 17; };
  tableHeader();
  for (const line of quote.lines) {
    const wrapped: string[] = doc.splitTextToSize(line.name, 85);
    const height = Math.max(15, wrapped.length * 5 + 7);
    if (y + height > 240) { doc.addPage(); drawHeader(); y = 60; tableHeader(); }
    doc.setFontSize(10); doc.text(wrapped, 19, y); doc.text(`${line.quantity} ${line.unit}`, 120, y); doc.text(number(line.price), 154, y, { align: 'right' }); doc.text(number(line.price * line.quantity), 191, y, { align: 'right' });
    y += height; doc.setDrawColor(225, 225, 225); doc.line(16, y - 7, 194, y - 7);
  }
  if (y > 215) { doc.addPage(); drawHeader(); y = 65; }
  const t = totals(quote.lines, quote.tax); y += 9;
  doc.text(`Total HT : ${number(t.ht)}`, 191, y, { align: 'right' }); y += 9;
  doc.text(`TVA (${quote.tax} %) : ${number(t.vat)}`, 191, y, { align: 'right' }); y += 12;
  doc.setFontSize(15); doc.text(`Total TTC : ${number(t.ttc)}`, 191, y, { align: 'right' }); y += 22;
  doc.setFontSize(9); doc.text('Bon pour accord : date et signature du client', 16, y);
  const count = doc.getNumberOfPages();
  for (let p = 1; p <= count; p++) { doc.setPage(p); doc.setFontSize(8); doc.setTextColor(110, 110, 110); doc.text('Prototype Batipilot IA - Aucun envoi réel', 16, 282); doc.text(`${p} / ${count}`, 194, 282, { align: 'right' }); }
  return doc.output('blob');
}
export function downloadPdf(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = filename; document.body.appendChild(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
