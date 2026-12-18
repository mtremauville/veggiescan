import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../../api/client'
import * as authApi from '../../api/auth'
import { renderWithProviders } from '../../test/render'
import SignInPage from './SignInPage'

vi.mock('../../api/auth')

describe('SignInPage', () => {
  it('propose Google, le formulaire, le mot de passe oublié et la création de compte', () => {
    renderWithProviders(<SignInPage />, { route: '/connexion' })

    expect(screen.getByRole('heading', { level: 1, name: 'Se connecter' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continuer avec Google' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mot de passe oublié ?' })).toHaveAttribute('href', '/mot-de-passe/oublie')
    expect(screen.getByRole('link', { name: 'Créer un compte' })).toHaveAttribute('href', '/inscription')
  })

  it('connecte avec les identifiants saisis', async () => {
    authApi.signIn.mockResolvedValue({ user: { id: 1, email: 'marie@exemple.fr' } })
    renderWithProviders(<SignInPage />, { route: '/connexion' })

    await userEvent.type(screen.getByLabelText('E-mail'), 'marie@exemple.fr')
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'un-mot-de-passe-solide')
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(authApi.signIn).toHaveBeenCalledWith({
      email: 'marie@exemple.fr',
      password: 'un-mot-de-passe-solide',
      remember_me: false,
    })
  })

  it('explique que la connexion Google a été annulée', () => {
    renderWithProviders(<SignInPage />, { route: '/connexion?erreur=google_annule' })

    expect(screen.getByRole('alert')).toHaveTextContent('Connexion avec Google annulée.')
  })

  it('confirme le déblocage du compte', () => {
    renderWithProviders(<SignInPage />, { route: '/connexion?deblocage=ok' })

    expect(screen.getByRole('status')).toHaveTextContent('Compte débloqué')
  })

  it('ouvre la démo avec « Essayer sans compte »', async () => {
    authApi.signInAsGuest.mockResolvedValue({ user: { id: 2, guest: true } })
    renderWithProviders(<SignInPage />, { route: '/connexion' })

    await userEvent.click(screen.getByRole('button', { name: 'Essayer sans compte' }))

    expect(authApi.signInAsGuest).toHaveBeenCalled()
  })

  it("affiche l'erreur quand trop d'accès invités sont demandés", async () => {
    authApi.signInAsGuest.mockRejectedValue(new ApiError(429, { error: 'Trop de tentatives, réessaie dans une minute.' }))
    renderWithProviders(<SignInPage />, { route: '/connexion' })

    await userEvent.click(screen.getByRole('button', { name: 'Essayer sans compte' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Trop de tentatives')
  })
})
