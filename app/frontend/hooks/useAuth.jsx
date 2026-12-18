import { createContext, useContext, useMemo, useState } from 'react'
import * as authApi from '../api/auth'

const AuthContext = createContext(null)

export function AuthProvider({ initialUser = null, children }) {
  const [user, setUser] = useState(initialUser)

  const value = useMemo(() => {
    const authenticate = async (call) => {
      const data = await call()
      setUser(data.user ?? null)
      return data
    }

    return {
      user,
      signUp: (values) => authenticate(() => authApi.signUp(values)),
      signIn: (values) => authenticate(() => authApi.signIn(values)),
      signInAsGuest: () => authenticate(() => authApi.signInAsGuest()),
      signOut: async () => {
        await authApi.signOut()
        setUser(null)
      },
    }
  }, [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider")

  return context
}
