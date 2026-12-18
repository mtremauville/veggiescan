export default function Checkbox({ id, invalid = false, describedBy, ...props }) {
  return (
    <input
      id={id}
      type="checkbox"
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className="mt-0.5 size-5 shrink-0 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      {...props}
    />
  )
}
