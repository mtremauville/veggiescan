import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '../../api/client'
import SignUpForm from './SignUpForm'

describe('SignUpForm', () => {
  it('envoie les valeurs saisies', async () => {
    const onSubmit = vi.fn().mockResolvedValue()
    render(<SignUpForm onSubmit={onSubmit} />)

    await userEvent.type(screen.getByLabelText('Prénom'), 'Marie')
    await userEvent.type(screen.getByLabelText('E-mail'), 'marie@exemple.fr')
    await userEvent.type(screen.getByLabelText('Mot de passe'), 'un-mot-de-passe-solide')
    await userEvent.click(screen.getByRole('checkbox'))
    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))

    expect(onSubmit).toHaveBeenCalledWith({
      first_name: 'Marie',
      email: 'marie@exemple.fr',
      password: 'un-mot-de-passe-solide',
      accept_terms: true,
    })
  })

  it('affiche les erreurs renvoyées par le serveur sous le champ concerné', async () => {
    const error = new ApiError(422, {
      errors: { email: ["L'adresse e-mail est déjà utilisée. Connecte-toi plutôt"] },
    })
    render(<SignUpForm onSubmit={vi.fn().mockRejectedValue(error)} />)

    await userEvent.click(screen.getByRole('button', { name: 'Créer mon compte' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('déjà utilisée')
    expect(screen.getByLabelText('E-mail')).toBeInvalid()
  })
})
