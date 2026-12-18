import { render, screen } from '@testing-library/react'
import TextField from './TextField'

describe('TextField', () => {
  it('associe le libellé au champ', () => {
    render(<TextField id="email" label="E-mail" />)

    expect(screen.getByLabelText('E-mail')).toBeValid()
  })

  it("affiche l'erreur et la relie au champ", () => {
    render(<TextField id="email" label="E-mail" error="Obligatoire" />)

    const input = screen.getByLabelText('E-mail')
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription('Obligatoire')
  })
})
