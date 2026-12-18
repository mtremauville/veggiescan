import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as authApi from '../../api/auth'
import { renderWithProviders } from '../../test/render'
import ForgotPasswordPage from './ForgotPasswordPage'

vi.mock('../../api/auth')

describe('ForgotPasswordPage', () => {
  it('affiche le même message neutre après la demande', async () => {
    authApi.requestPasswordReset.mockResolvedValue({ message: 'ok' })
    renderWithProviders(<ForgotPasswordPage />, { route: '/mot-de-passe/oublie' })

    await userEvent.type(screen.getByLabelText('E-mail'), 'marie@exemple.fr')
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer le lien' }))

    expect(authApi.requestPasswordReset).toHaveBeenCalledWith('marie@exemple.fr')
    expect(await screen.findByRole('status')).toHaveTextContent("un e-mail vient d'être envoyé")
  })
})
