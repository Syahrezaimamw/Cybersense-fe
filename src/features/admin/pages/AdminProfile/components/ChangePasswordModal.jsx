import { useState } from 'react'
import { api } from '../../../../../services/api'

const emptyPasswordForm = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

function getPasswordRequirements(form) {
  const { currentPassword, newPassword, confirmPassword } = form

  return [
    {
      id: 'currentPassword',
      label: 'Current password is required',
      met: currentPassword.length > 0,
      error: 'Current Password wajib diisi.',
    },
    {
      id: 'newPassword',
      label: 'New password is required',
      met: newPassword.length > 0,
      error: 'New Password wajib diisi.',
    },
    {
      id: 'minLength',
      label: 'Must be at least 10 characters long',
      met: newPassword.length >= 10,
      error: 'New Password harus memiliki minimal 10 karakter.',
    },
    {
      id: 'uppercase',
      label: 'Must include at least one uppercase letter',
      met: /[A-Z]/.test(newPassword),
      error: 'New Password harus mengandung minimal satu huruf uppercase.',
    },
    {
      id: 'lowercase',
      label: 'Must include at least one lowercase letter',
      met: /[a-z]/.test(newPassword),
      error: 'New Password harus mengandung minimal satu huruf lowercase.',
    },
    {
      id: 'number',
      label: 'Must include at least one number',
      met: /\d/.test(newPassword),
      error: 'New Password harus mengandung minimal satu angka.',
    },
    {
      id: 'different',
      label: 'Must differ from your current password',
      met:
        currentPassword.length > 0 &&
        newPassword.length > 0 &&
        newPassword !== currentPassword,
      error: 'New Password tidak boleh sama dengan Current Password.',
    },
    {
      id: 'confirmPassword',
      label: 'Confirm New Password is required',
      met: confirmPassword.length > 0,
      error: 'Confirm New Password wajib diisi.',
    },
    {
      id: 'match',
      label: 'New password and confirmation must match',
      met:
        newPassword.length > 0 &&
        confirmPassword.length > 0 &&
        confirmPassword === newPassword,
      error: 'Confirm New Password harus sama persis dengan New Password.',
    },
  ]
}

function ChangePasswordModal({ onClose, onPasswordUpdated }) {
  const [form, setForm] = useState(emptyPasswordForm)
  const [visibleFields, setVisibleFields] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const requirements = getPasswordRequirements(form)

  const updateField = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }))
  }

  const toggleVisibility = (field) => {
    setVisibleFields((currentFields) => ({
      ...currentFields,
      [field]: !currentFields[field],
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    if (requirements.some((requirement) => !requirement.met)) return

    setError('')
    setSaving(true)
    try {
      await api.patch('/users/me/password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      })
      setForm({ ...emptyPasswordForm })
      setVisibleFields({})
      onPasswordUpdated()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSaving(false)
    }
  }

  const getFieldErrors = (field) => {
    if (!hasAttemptedSubmit) return []

    const requirementIdsByField = {
      currentPassword: ['currentPassword'],
      newPassword: [
        'newPassword',
        'minLength',
        'uppercase',
        'lowercase',
        'number',
        'different',
      ],
      confirmPassword: ['confirmPassword', 'match'],
    }

    return (requirementIdsByField[field] ?? [])
      .map((id) => requirements.find((requirement) => requirement.id === id))
      .filter((requirement) => {
        if (requirement.met) return false
        if (
          field === 'newPassword' &&
          requirement.id !== 'newPassword' &&
          !form.newPassword
        ) {
          return false
        }
        if (requirement.id === 'different' && !form.currentPassword) return false
        if (
          requirement.id === 'match' &&
          (!form.confirmPassword || !form.newPassword)
        ) {
          return false
        }
        return true
      })
      .map((requirement) => requirement.error)
  }

  const fields = [
    {
      id: 'current-password',
      key: 'currentPassword',
      label: 'Current Password',
      placeholder: 'Enter current password',
    },
    {
      id: 'new-password',
      key: 'newPassword',
      label: 'New Password',
      placeholder: 'Enter new password',
    },
    {
      id: 'confirm-password',
      key: 'confirmPassword',
      label: 'Confirm New Password',
      placeholder: 'Confirm new password',
    },
  ]

  return (
    <div
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#27313f]/40 p-4 backdrop-blur-sm"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="change-password-title"
        className="flex max-h-[calc(100vh-2rem)] w-full max-w-lg flex-col overflow-y-auto rounded-xl border border-[#c4c6cf]/30 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#e6eeff] px-6 py-4">
          <div className="flex flex-col">
            <h2
              id="change-password-title"
              className="text-base leading-6 font-semibold text-[#121c2a]"
            >
              Change Password
            </h2>
            <span className="text-xs leading-[18px] text-[#505f7b]">
              Update your credentials to maintain institutional security.
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close change password dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#505f7b] transition-colors hover:bg-[#e6eeff] hover:text-[#121c2a]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 p-6"
        >
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{error}</p>}
          {fields.map(({ id, key, label, placeholder }) => {
            const errors = getFieldErrors(key)
            const errorIds = errors.map((_, index) => `${id}-error-${index}`)

            return (
              <div key={id} className="flex flex-col gap-1">
                <label
                  htmlFor={id}
                  className="text-xs leading-4 font-semibold text-[#121c2a]"
                >
                  {label}
                </label>
                <div className="relative">
                  <input
                    id={id}
                    type={visibleFields[key] ? 'text' : 'password'}
                    value={form[key]}
                    onChange={(event) => updateField(key, event.target.value)}
                    placeholder={placeholder}
                    aria-invalid={errors.length > 0}
                    aria-describedby={
                      errorIds.length ? errorIds.join(' ') : undefined
                    }
                    className={`h-[42px] w-full rounded-lg border bg-white pr-10 pl-3.5 text-sm leading-[22px] text-[#121c2a] transition-colors focus:outline-none ${
                      errors.length > 0
                        ? 'border-[#ba1a1a] focus:border-[#ba1a1a]'
                        : 'border-[#c4c6cf] focus:border-[#022448]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => toggleVisibility(key)}
                    aria-label={`${visibleFields[key] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                    className="absolute top-2.5 right-2.5 text-[#505f7b] focus:outline-none hover:text-[#121c2a]"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {visibleFields[key] ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                {errors.map((error, index) => (
                  <p
                    key={error}
                    id={errorIds[index]}
                    role="alert"
                    className="text-xs leading-[18px] text-[#ba1a1a]"
                  >
                    {error}
                  </p>
                ))}
              </div>
            )
          })}

          <div className="flex flex-col gap-2 rounded-lg border border-[#c4c6cf]/20 bg-[#eff4ff] p-4">
            <span className="text-[11px] leading-[14px] font-semibold tracking-wider text-[#022448] uppercase">
              Password Requirements:
            </span>
            <ul className="space-y-1 text-xs leading-[18px]">
              {requirements.map(({ id, label, met }) => (
                <li key={id} className="flex items-start gap-2">
                  <span
                    className={`material-symbols-outlined mt-px text-[16px] ${
                      met ? 'text-[#022448]' : 'text-[#74777f]'
                    }`}
                    aria-hidden="true"
                  >
                    {met ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                  <span className="flex flex-col">
                    <span className={met ? 'text-[#505f7b]' : 'text-[#74777f]'}>
                      {label}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[#e6eeff] pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-[38px] cursor-pointer rounded-lg px-4 text-xs leading-4 font-medium text-[#505f7b] transition-colors hover:bg-[#e6eeff] hover:text-[#121c2a]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="h-[38px] cursor-pointer rounded-lg bg-[#022448] px-6 text-xs leading-4 font-medium text-white shadow-sm transition-colors hover:bg-[#1e3a5f] disabled:opacity-60"
            >
              {saving ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default ChangePasswordModal
