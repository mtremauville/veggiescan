import { Route, Routes } from 'react-router'
import ForgotPasswordPage from './components/pages/ForgotPasswordPage'
import HomePage from './components/pages/HomePage'
import ResetPasswordPage from './components/pages/ResetPasswordPage'
import SignInPage from './components/pages/SignInPage'
import SignUpPage from './components/pages/SignUpPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/connexion" element={<SignInPage />} />
      <Route path="/inscription" element={<SignUpPage />} />
      <Route path="/mot-de-passe/oublie" element={<ForgotPasswordPage />} />
      <Route path="/mot-de-passe/nouveau" element={<ResetPasswordPage />} />
    </Routes>
  )
}
