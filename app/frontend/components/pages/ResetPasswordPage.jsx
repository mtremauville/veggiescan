import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { resetPassword } from '../../api/auth'
import ResetPasswordForm from '../organisms/ResetPasswordForm'
import AuthLayout from '../templates/AuthLayout'

export default function ResetPasswordPage() {
  const [params] = useSearchParams()
  const [done, setDone] = useState(false)

  const handleSubmit = async (values) => {
    await resetPassword(values)
    setDone(true)
  }

  return (
    <AuthLayout title="Nouveau mot de passe">
      {done ? (
        <>
          <p role="status">Mot de passe mis à jour. Tu peux te connecter.</p>
          <Link to="/connexion" className="text-center underline">
            Se connecter
          </Link>
        </>
      ) : (
        <ResetPasswordForm token={params.get('reset_password_token') ?? ''} onSubmit={handleSubmit} />
      )}
    </AuthLayout>
  )
}
