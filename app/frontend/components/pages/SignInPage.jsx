import { Link, Navigate, useSearchParams } from 'react-router'
import useFormSubmit from '../../hooks/useFormSubmit'
import { useAuth } from '../../hooks/useAuth'
import { fieldError } from '../../lib/formErrors'
import Button from '../atoms/Button'
import FieldError from '../atoms/FieldError'
import GoogleButton from '../molecules/GoogleButton'
import SignInForm from '../organisms/SignInForm'
import AuthLayout from '../templates/AuthLayout'

// Le serveur ramène l'utilisateur ici avec un paramètre quand Google ou le déblocage a échoué ou réussi
const ALERTS = {
  erreur: {
    google_annule: 'Connexion avec Google annulée.',
    google_impossible: "Connexion avec Google impossible : l'adresse e-mail n'est pas vérifiée ou le compte est verrouillé.",
  },
  deblocage: { invalide: 'Ce lien de déblocage est invalide ou a expiré.' },
}
const STATUSES = { deblocage: { ok: 'Compte débloqué : tu peux te connecter.' } }

function messageFrom(table, params) {
  for (const [key, messages] of Object.entries(table)) {
    const text = messages[params.get(key)]
    if (text) return text
  }
  return null
}

export default function SignInPage() {
  const { user, signIn, signInAsGuest } = useAuth()
  const guest = useFormSubmit(signInAsGuest)
  const [params] = useSearchParams()

  if (user) return <Navigate to="/" replace />

  const alert = messageFrom(ALERTS, params)
  const status = messageFrom(STATUSES, params)
  const footer = (
    <>
      Pas encore de compte ?{' '}
      <Link to="/inscription" className="underline">
        Créer un compte
      </Link>
    </>
  )

  return (
    <AuthLayout title="Se connecter" footer={footer}>
      {status && <p role="status">{status}</p>}
      <FieldError id="flash-error">{alert}</FieldError>
      <GoogleButton />
      <p className="text-center text-sm">ou avec ton e-mail</p>
      <SignInForm onSubmit={signIn} />
      <Link to="/mot-de-passe/oublie" className="text-center text-sm underline">
        Mot de passe oublié ?
      </Link>
      <hr className="border-ink/20" />
      <FieldError id="guest-error">{fieldError(guest.errors, 'base')}</FieldError>
      <Button type="button" disabled={guest.pending} onClick={() => guest.submit()}>
        Essayer sans compte
      </Button>
    </AuthLayout>
  )
}
