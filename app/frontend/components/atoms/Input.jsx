export default function Input({ id, type = 'text', invalid = false, describedBy, ...props }) {
  return (
    <input
      id={id}
      type={type}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className="w-full rounded-lg border border-ink/30 bg-surface-raised px-4 py-3 text-ink placeholder:text-ink/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-invalid:border-verdict-non-vegan"
      {...props}
    />
  )
}
