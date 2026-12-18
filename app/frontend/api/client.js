export const GENERIC_ERROR = 'Une erreur est survenue, réessaie dans un instant.'

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error ?? GENERIC_ERROR)
    this.name = 'ApiError'
    this.status = status
    this.errors = body?.errors ?? {}
  }
}

const csrfMeta = () => document.querySelector('meta[name="csrf-token"]')

export const csrfToken = () => csrfMeta()?.content

export async function request(path, { method = 'GET', body } = {}) {
  const response = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken() ?? '',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const data = await response.json().catch(() => null)

  if (!response.ok) throw new ApiError(response.status, data)

  // Devise renouvelle la session : on garde le nouveau jeton pour la requête suivante
  if (data?.csrf_token && csrfMeta()) csrfMeta().content = data.csrf_token

  return data
}
