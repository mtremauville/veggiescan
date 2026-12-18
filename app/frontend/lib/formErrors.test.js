import { ApiError, GENERIC_ERROR } from '../api/client'
import { fieldError, toFormErrors } from './formErrors'

describe('toFormErrors', () => {
  it('garde les erreurs par champ envoyées par le serveur', () => {
    const error = new ApiError(422, { errors: { email: ['est invalide'] } })

    expect(toFormErrors(error)).toEqual({ email: ['est invalide'] })
  })

  it('range un message global sous la clé base', () => {
    const error = new ApiError(401, { error: 'Identifiants incorrects' })

    expect(toFormErrors(error)).toEqual({ base: ['Identifiants incorrects'] })
  })

  it('cache les erreurs techniques (réseau, code)', () => {
    expect(toFormErrors(new TypeError('Failed to fetch'))).toEqual({ base: [GENERIC_ERROR] })
  })
})

describe('fieldError', () => {
  it("assemble les messages d'un champ, ou rien", () => {
    const errors = { email: ['est invalide', 'est trop long'] }

    expect(fieldError(errors, 'email')).toBe('est invalide est trop long')
    expect(fieldError(errors, 'password')).toBeUndefined()
  })
})
