import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../../api/client'
import SignInForm from './SignInForm'

describe('SignInForm', () => {
  it('envoie les identifiants et le choix « rester connecté »', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<SignInForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('E-mail'), 'marie@exemple.fr')
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'un-mot-de-passe-solide')
    await userEvent.click(screen.getByRole('checkbox', { name: 'Rester connecté' }))
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(onSubmit).toHaveBeenCalledWith({
      email: 'marie@exemple.fr',
      password: 'un-mot-de-passe-solide',
      remember_me: true,
    })
  })

  it('affiche le message générique du serveur', async () => {
    const error = new ApiError(401, { error: 'E-mail ou mot de passe incorrect.' })
    render(<SignInForm onSubmit={vi.fn().mockRejectedValue(error)} />)

    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('E-mail ou mot de passe incorrect.')
  })
})
