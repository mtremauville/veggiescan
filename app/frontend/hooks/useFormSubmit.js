import { useState } from 'react'
import { toFormErrors } from '../lib/formErrors'

export default function useFormSubmit(action) {
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(false)

  const submit = async (values) => {
    setPending(true)
    setErrors({})
    try {
      await action(values)
    } catch (error) {
      setErrors(toFormErrors(error))
    } finally {
      setPending(false)
    }
  }

  return { errors, pending, submit }
}
