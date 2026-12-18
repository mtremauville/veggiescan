import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as authApi from '../../api/auth'
import { renderWithProviders } from '../../test/render'
import SignUpPage from './SignUpPage'

vi.mock('../../api/auth')

describe('SignUpPage', () => {
  it('propose Google, le formulaire et le lien de connexion', () => {
    renderWithProviders(<SignUpPage />)

    expect(screen.getByRole('heading', { level: 1, name: 'Créer mon compte' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continuer avec Google' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/connexion')
  })

  it('crée le compte avec les valeurs saisies', async () => {
    authApi.signUp.mockResolvedValue({ user: { id: 1, email: 'marie@exemple.fr' } })
    renderWithProviders(<SignUpPage />)

    await userEvent.type(screen.getByLabelText('E-mail'), 'marie@exemple.fr')
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'un-mot-de-passe-solide')
    await userEvent.click(screen.getByRole('checkbox'))
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))

    expect(authApi.signUp).toHaveBeenCalledWith({
      first_name: '',
      email: 'marie@exemple.fr',
      password: 'un-mot-de-passe-solide',
      accept_terms: true,
    })
  })
})
