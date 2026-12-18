import { render, screen } from '@testing-library/react'
import CheckboxField from './CheckboxField'

describe('CheckboxField', () => {
  it('relie la case à son libellé', () => {
    render(<CheckboxField id="terms" name="accept_terms">J'accepte les conditions</CheckboxField>)

    expect(screen.getByRole('checkbox', { name: "J'accepte les conditions" })).not.toBeChecked()
  })

  it("affiche l'erreur et la relie à la case", () => {
    render(
      <CheckboxField id="terms" error="doivent être acceptées">
        J'accepte les conditions
      </CheckboxField>,
    )

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeInvalid()
    expect(checkbox).toHaveAccessibleDescription('doivent être acceptées')
  })
})
