import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import AuthLayout from './AuthLayout'

describe('AuthLayout', () => {
  it('affiche le titre, le contenu et le pied de page', () => {
    render(
      <MemoryRouter>
        <AuthLayout title="Créer mon compte" footer={<span>Déjà inscrit ?</span>}>
          <p>Le formulaire</p>
        </AuthLayout>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Créer mon compte' })).toBeInTheDocument()
    expect(screen.getByText('Le formulaire')).toBeInTheDocument()
    expect(screen.getByText('Déjà inscrit ?')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'VeggieScan' })).toHaveAttribute('href', '/')
  })
})
