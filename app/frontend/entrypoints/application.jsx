import { createRoot } from 'react-dom/client'
import HomePage from '../components/pages/HomePage'

const container = document.getElementById('root')
if (container) createRoot(container).render(<HomePage />)
