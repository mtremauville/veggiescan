import { render, screen } from '@testing-library/react'
import FieldError from './FieldError'

describe('FieldError', () => {
  it("n'affiche rien sans message", () => {
    const { container } = render(<FieldError id="email-error" />)

    expect(container).toBeEmptyDOMElement()
  })

  it('annonce le message aux lecteurs d\'écran', () => {
    render(<FieldError id="email-error">Obligatoire</FieldError>)

    expect(screen.getByRole('alert')).toHaveTextContent('Obligatoire')
  })
})
