import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ForgotPasswordForm from './ForgotPasswordForm'

describe('ForgotPasswordForm', () => {
  it("envoie l'adresse saisie", async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<ForgotPasswordForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('E-mail'), 'marie@exemple.fr')
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer le lien' }))

    expect(onSubmit).toHaveBeenCalledWith({ email: 'marie@exemple.fr' })
  })
})
