import FieldError from '../atoms/FieldError'
import Input from '../atoms/Input'
import Label from '../atoms/Label'

export default function TextField({ id, label, error, ...inputProps }) {
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} invalid={Boolean(error)} describedBy={errorId} {...inputProps} />
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  )
}
