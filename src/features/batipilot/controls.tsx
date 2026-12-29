import type { ReactNode } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
export function Modal({ title, description, open, onClose, children, wide = false }: { title: string; description: string; open: boolean; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return <Dialog open={open} onOpenChange={v => { if (!v) onClose(); }}><DialogContent className={`demo-modal ${wide ? 'demo-modal-wide' : ''}`}><div><DialogTitle>{title}</DialogTitle><DialogDescription className="mt-2">{description}</DialogDescription></div>{children}</DialogContent></Dialog>;
}
export function Choice({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (s: string) => void }) {
  return <Select value={value} onValueChange={onChange}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger><SelectContent>{options.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>;
}
