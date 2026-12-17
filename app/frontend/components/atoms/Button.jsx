export default function Button({ children, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className="rounded-full bg-brand px-6 py-3 font-semibold text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      {...props}
    >
      {children}
    </button>
  )
}
