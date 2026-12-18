import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from '../hooks/useAuth'
import AppRoutes from '../routes'

const container = document.getElementById('root')

if (container) {
  // Le serveur dépose l'utilisateur connecté dans data-current-user (voir pages/home.html.erb)
  const initialUser = container.dataset.currentUser ? JSON.parse(container.dataset.currentUser) : null

  createRoot(container).render(
    <AuthProvider initialUser={initialUser}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>,
  )
}
