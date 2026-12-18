import { render, screen } from '@testing-library/react'
import Input from './Input'

describe('Input', () => {
  it("n'est pas en erreur par défaut", () => {
    render(<Input id="email" />)

    expect(screen.getByRole('textbox')).toBeValid()
  })

  it("signale l'erreur et pointe vers son message", () => {
    render(<Input id="email" invalid describedBy="email-error" />)

    const input = screen.getByRole('textbox')
    expect(input).toBeInvalid()
    expect(input).toHaveAttribute('aria-describedby', 'email-error')
  })
})
