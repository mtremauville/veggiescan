import { render, screen } from '@testing-library/react'
import HomePage from './HomePage'

describe('HomePage', () => {
  it('affiche le titre VeggieScan et le bouton de scan', () => {
    render(<HomePage />)

    expect(screen.getByRole('heading', { name: 'VeggieScan' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Scanner un produit' })).toBeInTheDocument()
  })
})
