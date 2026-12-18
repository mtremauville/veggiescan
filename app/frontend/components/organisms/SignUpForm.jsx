import { useState } from 'react'
import useFormSubmit from '../../hooks/useFormSubmit'
import { fieldError } from '../../lib/formErrors'
import Button from '../atoms/Button'
import FieldError from '../atoms/FieldError'
import CheckboxField from '../molecules/CheckboxField'
import TextField from '../molecules/TextField'

const INITIAL_VALUES = { first_name: '', email: '', password: '', accept_terms: false }

export default function SignUpForm({ onSubmit }) {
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
        id="first_name"
        name="first_name"
        label="Prénom"
        autoComplete="given-name"
        value={values.first_name}
        onChange={handleChange}
        error={fieldError(errors, 'first_name')}
      />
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
        placeholder="12 caractères minimum"
        autoComplete="new-password"
        value={values.password}
        onChange={handleChange}
        error={fieldError(errors, 'password')}
      />
      <CheckboxField
        id="accept_terms"
        name="accept_terms"
        checked={values.accept_terms}
        onChange={handleChange}
        error={fieldError(errors, 'accept_terms')}
      >
        J'accepte les conditions d'utilisation et la politique de confidentialité
      </CheckboxField>
      <FieldError id="form-error">{fieldError(errors, 'base')}</FieldError>
      <Button type="submit" disabled={pending}>
        Créer mon compte
      </Button>
    </form>
  )
}
