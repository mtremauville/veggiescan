import { render, screen } from '@testing-library/react'
import GoogleButton from './GoogleButton'

describe('GoogleButton', () => {
  it('poste un formulaire vers OmniAuth avec le jeton CSRF', () => {
    document.head.innerHTML = '<meta name="csrf-token" content="jeton-123">'

    const { container } = render(<GoogleButton />)

    const form = container.querySelector('form')
    expect(form).toHaveAttribute('action', '/api/users/auth/google_oauth2')
    expect(form).toHaveAttribute('method', 'post')
    expect(form.querySelector('input[name="authenticity_token"]')).toHaveValue('jeton-123')
    expect(screen.getByRole('button', { name: 'Continuer avec Google' })).toBeInTheDocument()
  })
})
