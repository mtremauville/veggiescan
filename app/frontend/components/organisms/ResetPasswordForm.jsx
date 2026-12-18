import { useState } from 'react'
import useFormSubmit from '../../hooks/useFormSubmit'
import { fieldError } from '../../lib/formErrors'
import Button from '../atoms/Button'
import FieldError from '../atoms/FieldError'
import TextField from '../molecules/TextField'

export default function ResetPasswordForm({ token, onSubmit }) {
  const [password, setPassword] = useState('')
  const { errors, pending, submit } = useFormSubmit(onSubmit)

  const handleSubmit = (event) => {
    event.preventDefault()
    submit({ reset_password_token: token, password })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        id="password"
        name="password"
        type="password"
        label="Nouveau mot de passe"
        placeholder="12 caractères minimum"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={fieldError(errors, 'password')}
      />
      <FieldError id="token-error">{fieldError(errors, 'reset_password_token')}</FieldError>
      <FieldError id="form-error">{fieldError(errors, 'base')}</FieldError>
      <Button type="submit" disabled={pending}>
        Enregistrer
      </Button>
    </form>
  )
}
