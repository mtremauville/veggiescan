import { csrfToken } from '../../api/client'

// OmniAuth 2 exige un POST avec jeton CSRF : un vrai formulaire, pas un lien ni un fetch
export default function GoogleButton({ children = 'Continuer avec Google' }) {
  return (
    <form action="/api/users/auth/google_oauth2" method="post">
      <input type="hidden" name="authenticity_token" defaultValue={csrfToken() ?? ''} />
      <button
        type="submit"
        className="w-full rounded-full border border-ink/40 px-6 py-3 font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {children}
      </button>
    </form>
  )
}
