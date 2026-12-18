import { useState } from 'react'
import useFormSubmit from '../../hooks/useFormSubmit'
import { fieldError } from '../../lib/formErrors'
import Button from '../atoms/Button'
import FieldError from '../atoms/FieldError'
import CheckboxField from '../molecules/CheckboxField'
import TextField from '../molecules/TextField'

const INITIAL_VALUES = { email: '', password: '', remember_me: false }

export default function SignInForm({ onSubmit }) {
  const [values, setValues] = useState(INITIAL_VALUES)
  const { errors, pending, submit } = useFormSubmit(onSubmit)

  const handleChange = ({ target }) => {
    const value = target.type === 'checkbox' ? target.checked : target.value
    setValues((current) => ({ ...current, [target.name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    submit(values)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        id="email"
        name="email"
        type="email"
        label="E-mail"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={fieldError(errors, 'email')}
      />
      <TextField
        id="password"
        name="password"
        type="password"
        label="Mot de passe"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={fieldError(errors, 'password')}
      />
      <CheckboxField id="remember_me" name="remember_me" checked={values.remember_me} onChange={handleChange}>
        Rester connecté
      </CheckboxField>
      <FieldError id="form-error">{fieldError(errors, 'base')}</FieldError>
      <Button type="submit" disabled={pending}>
        Se connecter
      </Button>
    </form>
  )
}
