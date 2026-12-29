import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Client, Conversation, Invoice, Profile, Quote, Service } from './domain';
function useDemoState() {
  const [signedIn, setSignedIn] = useState(false);
  const [profile, setProfile] = useState<Profile>({ name: '', email: '', company: '', address: '', siret: '', tax: 0 });
  const [services, setServices] = useState<Service[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState('');
  const [plan, setPlan] = useState<'trial' | 'paid'>('trial');
  const [expired, setExpired] = useState(false);
  const [pdfCount, setPdfCount] = useState(0);
  const [emails, setEmails] = useState<string[]>([]);
  const addEmail = (text: string) => setEmails(old => [text, ...old]);
  const newConversation = () => { const id = crypto.randomUUID(); setConversations(old => [...old, { id, title: 'Nouvelle conversation', messages: [] }]); setActiveId(id); return id; };
  return { signedIn, setSignedIn, profile, setProfile, services, setServices, clients, setClients, quotes, setQuotes, invoices, setInvoices, conversations, setConversations, activeId, setActiveId, plan, setPlan, expired, setExpired, pdfCount, setPdfCount, emails, addEmail, newConversation };
}
type DemoStore = ReturnType<typeof useDemoState>;
const Context = createContext<DemoStore | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) { return <Context.Provider value={useDemoState()}>{children}</Context.Provider>; }
export function useDemo() { const value = useContext(Context); if (!value) throw new Error('DemoProvider required'); return value; }
