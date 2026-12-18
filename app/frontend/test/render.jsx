import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AuthProvider } from '../hooks/useAuth'

// Affiche un composant avec le routeur et l'état de connexion, comme dans l'app
export function renderWithProviders(ui, { route = '/', user = null } = {}) {
  return render(
    <AuthProvider initialUser={user}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AuthProvider>,
  )
}
