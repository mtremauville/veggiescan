import { useState } from 'react'
import { Link } from 'react-router'
import { requestPasswordReset } from '../../api/auth'
import ForgotPasswordForm from '../organisms/ForgotPasswordForm'
import AuthLayout from '../templates/AuthLayout'

const SENT_MESSAGE = "Si un compte existe pour cette adresse, un e-mail vient d'être envoyé. Le lien est valable 2 heures."

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)

  const handleSubmit = async ({ email }) => {
    await requestPasswordReset(email)
    setSent(true)
  }

  const footer = (
    <Link to="/connexion" className="underline">
      Retour à la connexion
    </Link>
  )

  return (
    <AuthLayout title="Mot de passe oublié" footer={footer}>
      {sent ? <p role="status">{SENT_MESSAGE}</p> : <ForgotPasswordForm onSubmit={handleSubmit} />}
    </AuthLayout>
  )
}
