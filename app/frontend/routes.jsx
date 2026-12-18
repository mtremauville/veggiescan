import { Route, Routes } from 'react-router'
import HomePage from './components/pages/HomePage'
import SignUpPage from './components/pages/SignUpPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/inscription" element={<SignUpPage />} />
    </Routes>
  )
}
