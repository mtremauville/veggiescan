import { ApiError, GENERIC_ERROR } from '../api/client'

// Transforme n'importe quelle erreur en { champ: [messages] }, la clé base étant le message global
export function toFormErrors(error) {
  if (!(error instanceof ApiError)) return { base: [GENERIC_ERROR] }
  if (Object.keys(error.errors).length > 0) return error.errors

  return { base: [error.message] }
}

export const fieldError = (errors, name) => errors[name]?.join(' ')
