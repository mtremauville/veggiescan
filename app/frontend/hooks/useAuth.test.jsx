import { act, renderHook } from '@testing-library/react'
import * as authApi from '../api/auth'
import { AuthProvider, useAuth } from './useAuth'

vi.mock('../api/auth')

const marie = { id: 1, email: 'marie@exemple.fr', first_name: 'Marie' }

describe('useAuth', () => {
  it("démarre avec l'utilisateur transmis par le serveur", () => {
    const wrapper = ({ children }) => <AuthProvider initialUser={marie}>{children}</AuthProvider>

    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(result.current.user).toEqual(marie)
  })

  it('connecte puis déconnecte', async () => {
    authApi.signIn.mockResolvedValue({ user: marie })
    authApi.signOut.mockResolvedValue({})
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>
    const { result } = renderHook(() => useAuth(), { wrapper })

    await act(async () => {
      await result.current.signIn({ email: marie.email, password: 'secret' })
    })
    expect(authApi.signIn).toHaveBeenCalledWith({ email: marie.email, password: 'secret' })
    expect(result.current.user).toEqual(marie)

    await act(async () => {
      await result.current.signOut()
    })
    expect(result.current.user).toBeNull()
  })

  it('refuse de servir hors AuthProvider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})

    expect(() => renderHook(() => useAuth())).toThrow('AuthProvider')
  })
})
