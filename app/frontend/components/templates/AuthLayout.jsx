import { Link } from 'react-router'

export default function AuthLayout({ title, footer, children }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 p-6">
      <header className="text-center">
        <Link to="/" className="text-lg font-bold text-brand">
          VeggieScan
        </Link>
        <h1 className="mt-4 text-3xl font-bold">{title}</h1>
      </header>
      {children}
      {footer && <p className="text-center text-sm">{footer}</p>}
    </main>
  )
}
