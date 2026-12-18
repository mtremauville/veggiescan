import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as authApi from '../../api/auth'
import { renderWithProviders } from '../../test/render'
import ResetPasswordPage from './ResetPasswordPage'

vi.mock('../../api/auth')

describe('ResetPasswordPage', () => {
  it('change le mot de passe avec le jeton du lien puis propose de se connecter', async () => {
    authApi.resetPassword.mockResolvedValue({ message: 'ok' })
    renderWithProviders(<ResetPasswordPage />, { route: '/mot-de-passe/nouveau?reset_password_token=abc' })

    await userEvent.type(screen.getByLabelText('Nouveau mot de passe'), 'nouveau-mot-de-passe-12')
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    expect(authApi.resetPassword).toHaveBeenCalledWith({
      reset_password_token: 'abc',
      password: 'nouveau-mot-de-passe-12',
    })
    expect(await screen.findByRole('status')).toHaveTextContent('Mot de passe mis à jour')
    expect(screen.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/connexion')
  })
})
