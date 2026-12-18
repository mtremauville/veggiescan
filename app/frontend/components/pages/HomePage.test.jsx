import { screen } from '@testing-library/react'
import { renderWithProviders } from '../../test/render'
import HomePage from './HomePage'

describe('HomePage', () => {
  it('affiche le titre VeggieScan et le bouton de scan', () => {
    renderWithProviders(<HomePage />)

    expect(screen.getByRole('heading', { name: 'VeggieScan' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Scanner un produit' })).toBeInTheDocument()
  })

  it('propose de se connecter ou de créer un compte aux visiteurs', () => {
    renderWithProviders(<HomePage />)

    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/connexion')
    expect(screen.getByRole('link', { name: 'Créer un compte' })).toHaveAttribute('href', '/inscription')
  })

  it("salue l'utilisateur connecté", () => {
    renderWithProviders(<HomePage />, { user: { id: 1, email: 'marie@exemple.fr', first_name: 'Marie' } })

    expect(screen.getByText('Connecté en tant que Marie')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Se connecter' })).not.toBeInTheDocument()
  })
})
