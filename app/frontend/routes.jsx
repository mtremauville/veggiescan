import { Route, Routes } from 'react-router'
import HomePage from './components/pages/HomePage'
import SignInPage from './components/pages/SignInPage'
import SignUpPage from './components/pages/SignUpPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/connexion" element={<SignInPage />} />
      <Route path="/inscription" element={<SignUpPage />} />
    </Routes>
  )
}
