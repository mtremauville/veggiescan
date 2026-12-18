import Checkbox from '../atoms/Checkbox'
import FieldError from '../atoms/FieldError'
import Label from '../atoms/Label'

export default function CheckboxField({ id, error, children, ...checkboxProps }) {
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-3">
        <Checkbox id={id} invalid={Boolean(error)} describedBy={errorId} {...checkboxProps} />
        <Label htmlFor={id}>{children}</Label>
      </div>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  )
}
