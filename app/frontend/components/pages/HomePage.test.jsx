import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as authApi from '../../api/auth'
import { renderWithProviders } from '../../test/render'
import HomePage from './HomePage'

vi.mock('../../api/auth')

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

  it("déconnecte l'utilisateur", async () => {
    authApi.signOut.mockResolvedValue({})
    renderWithProviders(<HomePage />, { user: { id: 1, email: 'marie@exemple.fr', first_name: 'Marie' } })

    await userEvent.click(screen.getByRole('button', { name: 'Se déconnecter' }))

    expect(authApi.signOut).toHaveBeenCalled()
    expect(await screen.findByRole('link', { name: 'Se connecter' })).toBeInTheDocument()
  })
})
