import { Link, Navigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import GoogleButton from '../molecules/GoogleButton'
import SignUpForm from '../organisms/SignUpForm'
import AuthLayout from '../templates/AuthLayout'

export default function SignUpPage() {
  const { user, signUp } = useAuth()

  if (user) return <Navigate to="/" replace />

  const footer = (
    <>
      Déjà inscrit ?{' '}
      <Link to="/connexion" className="underline">
        Se connecter
      </Link>
    </>
  )

  return (
    <AuthLayout title="Créer mon compte" footer={footer}>
      <GoogleButton />
      <p className="text-center text-sm">ou avec ton e-mail</p>
      <SignUpForm onSubmit={signUp} />
    </AuthLayout>
  )
}
