import { request } from './client'

export const signUp = (values) => request('/api/users', { method: 'POST', body: { user: values } })

export const signIn = (values) => request('/api/users/sign_in', { method: 'POST', body: { user: values } })

export const signOut = () => request('/api/users/sign_out', { method: 'DELETE' })

export const signInAsGuest = () => request('/api/guest', { method: 'POST' })

export const requestPasswordReset = (email) =>
  request('/api/users/password', { method: 'POST', body: { user: { email } } })

export const resetPassword = (values) => request('/api/users/password', { method: 'PUT', body: { user: values } })
