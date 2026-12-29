import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DemoProvider, useDemo } from './store';
import { Chat } from './chat';
function ReadyChat() {
 const d = useDemo();
 return <><button onClick={() => d.setServices([{ id: 'f', name: 'Faïence', unit: 'm²', price: 40 }, { id: 'p', name: 'Peinture', unit: 'm²', price: 20 }])}>Configurer les tarifs</button><Chat openCatalog={() => {}} openQuote={() => {}} openDocuments={() => {}}/></>;
}
describe('Chat de démonstration', () => {
 it('ouvre le tableau quand on essaie de parler sans prestations', () => { const open = vi.fn(); render(<DemoProvider><Chat openCatalog={open} openQuote={() => {}} openDocuments={() => {}}/></DemoProvider>); expect(screen.getByText('Tu dois obligatoirement remplir le tableau')).toBeVisible(); fireEvent.click(screen.getByRole('button', { name: 'Parler à Batipilot' })); expect(open).toHaveBeenCalledOnce(); expect(screen.getByRole('textbox', { name: 'Décrire votre chantier' })).toHaveAttribute('readonly'); });
 it('arrêter la voix remplit la saisie sans envoyer le message avant vérification', () => { render(<DemoProvider><ReadyChat/></DemoProvider>); fireEvent.click(screen.getByRole('button', { name: 'Configurer les tarifs' })); fireEvent.click(screen.getByRole('button', { name: 'Parler à Batipilot' })); fireEvent.click(screen.getByRole('button', { name: 'Arrêter la voix simulée' })); expect(screen.getByRole('textbox', { name: 'Décrire votre chantier' })).toHaveValue('Je souhaite poser 24 m² de faïence et réaliser 24 m² de peinture dans une chambre.'); expect(screen.getByRole('button', { name: 'Envoyer le message' })).toBeVisible(); expect(screen.queryByText('Voici votre devis préparé', { exact: false })).not.toBeInTheDocument(); });
});
