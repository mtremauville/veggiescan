import { Link } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import Button from '../atoms/Button'

export default function HomePage() {
  const { user, signOut } = useAuth()

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-bold text-brand">VeggieScan</h1>
      <p>Scanne un produit, découvre s'il est vegan.</p>
      <Button>Scanner un produit</Button>
      {user ? (
        <>
          <p>Connecté en tant que {user.first_name || user.email}</p>
          <Button onClick={signOut}>Se déconnecter</Button>
        </>
      ) : (
        <nav aria-label="Compte" className="flex gap-6 underline">
          <Link to="/connexion">Se connecter</Link>
          <Link to="/inscription">Créer un compte</Link>
        </nav>
      )}
    </main>
  )
}
