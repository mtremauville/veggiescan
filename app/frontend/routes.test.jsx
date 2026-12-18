import { screen } from '@testing-library/react'
import { renderWithProviders } from './test/render'
import AppRoutes from './routes'

describe('AppRoutes', () => {
  it.each([
    ['/', 'VeggieScan'],
    ['/connexion', 'Se connecter'],
    ['/inscription', 'Créer mon compte'],
  ])('affiche la page %s', (route, title) => {
    renderWithProviders(<AppRoutes />, { route })

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument()
  })
})
