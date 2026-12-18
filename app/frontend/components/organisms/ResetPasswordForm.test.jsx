import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../../api/client'
import ResetPasswordForm from './ResetPasswordForm'

describe('ResetPasswordForm', () => {
  it('envoie le nouveau mot de passe avec le jeton du lien', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<ResetPasswordForm token="abc" onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Nouveau mot de passe'), 'nouveau-mot-de-passe-12')
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    expect(onSubmit).toHaveBeenCalledWith({ reset_password_token: 'abc', password: 'nouveau-mot-de-passe-12' })
  })

  it('signale un lien expiré ou déjà utilisé', async () => {
    const error = new ApiError(422, { errors: { reset_password_token: ["Le lien de réinitialisation n'est pas valide"] } })
    render(<ResetPasswordForm token="abc" onSubmit={vi.fn().mockRejectedValue(error)} />)

    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }))

    expect(await screen.findByRole('alert')).toHaveTextContent("Le lien de réinitialisation n'est pas valide")
  })
})
