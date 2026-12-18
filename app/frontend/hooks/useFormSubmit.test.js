import { act, renderHook } from '@testing-library/react'
import { ApiError } from '../api/client'
import useFormSubmit from './useFormSubmit'

describe('useFormSubmit', () => {
  it('expose les erreurs du serveur puis les efface au succès', async () => {
    const action = vi
      .fn()
      .mockRejectedValueOnce(new ApiError(422, { errors: { email: ['est invalide'] } }))
      .mockResolvedValueOnce()
    const { result } = renderHook(() => useFormSubmit(action))

    await act(async () => {
      await result.current.submit({ email: 'x' })
    })
    expect(result.current.errors).toEqual({ email: ['est invalide'] })
    expect(result.current.pending).toBe(false)

    await act(async () => {
      await result.current.submit({ email: 'ok@exemple.fr' })
    })
    expect(result.current.errors).toEqual({})
    expect(action).toHaveBeenLastCalledWith({ email: 'ok@exemple.fr' })
  })
})
