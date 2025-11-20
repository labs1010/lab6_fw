import React, { useState } from 'react'
import { Participant } from '../types'

interface RegistrationFormProps {
  onAddParticipant: (participant: Omit<Participant, 'id'>) => void
}

interface FormState {
  fullName: string
  email: string
  phone: string
  birthDate: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  birthDate?: string
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onAddParticipant
}) => {
  const [values, setValues] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    birthDate: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    phone: false,
    birthDate: false
  })

  const validate = (v: FormState): FormErrors => {
    const newErrors: FormErrors = {}

    if (!v.fullName.trim()) {
      newErrors.fullName = 'Ім\'я є обов\'язковим'
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!v.email.trim()) {
      newErrors.email = 'Email є обов\'язковим'
    } else if (!emailRegex.test(v.email)) {
      newErrors.email = 'Некоректний формат email'
    }

    const phoneRegex = /^\+?[0-9\s\-]{7,15}$/
    if (!v.phone.trim()) {
      newErrors.phone = 'Телефон є обов\'язковим'
    } else if (!phoneRegex.test(v.phone)) {
      newErrors.phone = 'Некоректний формат телефону'
    }

    if (!v.birthDate) {
      newErrors.birthDate = 'Дата народження є обов\'язковою'
    } else {
      const today = new Date()
      const selectedDate = new Date(v.birthDate)
      // порівнюємо лише дату без часу
      const todayDateOnly = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      )
      if (selectedDate > todayDateOnly) {
        newErrors.birthDate = 'Дата народження не може бути у майбутньому'
      }
    }

    return newErrors
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
  }

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement>
  ) => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    const newErrors = validate(values)
    setErrors(newErrors)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      birthDate: true
    })
    const hasErrors = Object.values(validationErrors).some(Boolean)
    if (hasErrors) {
      return
    }

    onAddParticipant(values)
    // очищення форми без повторної валідації
    setValues({
      fullName: '',
      email: '',
      phone: '',
      birthDate: ''
    })
    setErrors({})
    setTouched({
      fullName: false,
      email: false,
      phone: false,
      birthDate: false
    })
  }

  const getInputClassName = (field: keyof FormState) => {
    const showError = touched[field] && errors[field]
    return 'form-control' + (showError ? ' is-invalid' : '')
  }

  return (
    <div>
      <h2 className="mb-3">Реєстрація учасника</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label" htmlFor="fullName">
            ПІБ
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className={getInputClassName('fullName')}
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {touched.fullName && errors.fullName && (
            <div className="invalid-feedback">{errors.fullName}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={getInputClassName('email')}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {touched.email && errors.email && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="phone">
            Телефон
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={getInputClassName('phone')}
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {touched.phone && errors.phone && (
            <div className="invalid-feedback">{errors.phone}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="birthDate">
            Дата народження
          </label>
          <input
            id="birthDate"
            name="birthDate"
            type="date"
            className={getInputClassName('birthDate')}
            value={values.birthDate}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          />
          {touched.birthDate && errors.birthDate && (
            <div className="invalid-feedback">{errors.birthDate}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Save
        </button>
      </form>
    </div>
  )
}
