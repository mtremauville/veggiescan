export default function FieldError({ id, children }) {
  if (!children) return null

  return (
    <p id={id} role="alert" className="text-sm text-verdict-non-vegan">
      {children}
    </p>
  )
}
