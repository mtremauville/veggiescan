import { useState } from 'react'
import useFormSubmit from '../../hooks/useFormSubmit'
import { fieldError } from '../../lib/formErrors'
import Button from '../atoms/Button'
import FieldError from '../atoms/FieldError'
import TextField from '../molecules/TextField'

export default function ForgotPasswordForm({ onSubmit }) {
  const [email, setEmail] = useState('')
  const { errors, pending, submit } = useFormSubmit(onSubmit)

  const handleSubmit = (event) => {
    event.preventDefault()
    submit({ email })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        id="email"
        name="email"
        type="email"
        label="E-mail"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={fieldError(errors, 'email')}
      />
      <FieldError id="form-error">{fieldError(errors, 'base')}</FieldError>
      <Button type="submit" disabled={pending}>
        Envoyer le lien
      </Button>
    </form>
  )
}
