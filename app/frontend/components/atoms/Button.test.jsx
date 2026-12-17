import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from './Button'

describe('Button', () => {
  it('affiche son libellé', () => {
    render(<Button>Scanner</Button>)

    expect(screen.getByRole('button', { name: 'Scanner' })).toBeInTheDocument()
  })

  it('appelle onClick au clic', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Scanner</Button>)

    await userEvent.click(screen.getByRole('button', { name: 'Scanner' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
