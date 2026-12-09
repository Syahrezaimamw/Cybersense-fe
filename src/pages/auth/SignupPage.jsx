
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LoaderCircle, ShieldCheck, X } from 'lucide-react'
import AuthLayout from '../../layouts/AuthLayout'
import { useAuth } from '../../contexts/AuthContext'

function PasswordInput({
  label,
  name,
  value,
  show,
  toggle,
  placeholder,
  onChange
}) {
  return (
    <div className="flex flex-col space-y-1.5">
      <label
        htmlFor={name}
        className="text-sm font-medium text-primary"
      >
        {label}
      </label>

      <div className="relative w-full">
        <input
          id={name}
          name={name}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="w-full h-12 pl-4 pr-12 rounded-xl bg-white text-primary
          border border-slate-200 focus:border-primary-container
          focus:ring-1 focus:ring-primary-container focus:outline-none
          transition-all placeholder:text-slate-400"
        />

        <button
          type="button"
          onClick={toggle}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 px-4 flex items-center
          text-secondary hover:text-primary transition-colors"
        >
          {show ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      </div>
    </div>
  )
}

export default function SignupPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    pw: '',
    pw2: ''
  })

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [privacyConsent, setPrivacyConsent] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const submittingRef = useRef(false)
  const privacyTriggerRef = useRef(null)
  const privacyCloseRef = useRef(null)

  const { signup } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!privacyOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    privacyCloseRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setPrivacyOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      privacyTriggerRef.current?.focus()
    }
  }, [privacyOpen])

  // Menghitung kekuatan password
  const getPasswordStrength = (password) => {
    if (!password) return { score: 0, label: '-' }

    const hasLength = password.length >= 8
    const hasNumber = /[0-9]/.test(password)
    const hasUpperOrSpecial =
      /[A-Z]/.test(password) || /[^A-Za-z0-9]/.test(password)

    let score = 0

    if (password.length >= 4) score++
    if (hasLength && hasNumber) score++
    if (hasLength && hasNumber && hasUpperOrSpecial) score++

    if (score <= 1) {
      return { score: 1, label: 'Lemah' }
    }

    if (score === 2) {
      return { score: 2, label: 'Sedang' }
    }

    return { score: 3, label: 'Kuat' }
  }

  const strength = getPasswordStrength(form.pw)

  // Warna indikator kekuatan password
  const getBarColor = (index) => {
    if (index >= strength.score) {
      return 'bg-slate-200'
    }

    if (strength.score === 1) {
      return 'bg-red-600'
    }

    if (strength.score === 2) {
      return 'bg-secondary'
    }

    return 'bg-primary-container'
  }

  // Warna label kekuatan password
  const getStrengthColor = () => {
    if (strength.score === 1) return 'text-red-600'
    if (strength.score === 2) return 'text-secondary'
    if (strength.score === 3) return 'text-primary'
    return 'text-outline'
  }

  // Mengubah nilai input
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value
    }))

    setError('')
  }

  // Submit form
  const submit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return
    setError('')

    if (!privacyConsent) {
      setError('Please agree to the Privacy Notice first.')
      return
    }

    if (!form.email.trim().toLowerCase().endsWith('@gmail.com')) {
      setError('Please use a Gmail address ending in @gmail.com.')
      return
    }

    if (form.pw.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (!/[A-Za-z]/.test(form.pw) || !/[0-9]/.test(form.pw)) {
      setError('Password must contain letters and numbers.')
      return
    }

    if (form.pw !== form.pw2) {
      setError('Passwords do not match.')
      return
    }

    submittingRef.current = true
    setSubmitting(true)
    try {
      await signup(form)
      navigate('/verify-email', {
        state: { email: form.email.trim().toLowerCase() }
      })
    } catch (apiError) {
      setError(apiError.message)
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-[460px] bg-white rounded-xl
      shadow-xl border border-slate-100 p-8 sm:p-10">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-9 h-9 rounded-lg bg-primary
            flex items-center justify-center text-white">
              <ShieldCheck size={21} />
            </div>

            <span className="font-semibold text-primary text-lg">
              CyberSense
            </span>
          </div>

          <h1 className="text-2xl font-bold text-primary tracking-tight">
            Create your account
          </h1>

          <p className="text-sm text-secondary mt-2">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-primary-container hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>

        {/* Signup Form */}
        <form onSubmit={submit} className="flex flex-col space-y-5">

          {/* Full Name */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-primary">
              Full Name
            </label>

            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Alex Morgan"
              required
              className="w-full h-12 px-4 rounded-xl border
              border-slate-200 bg-white text-primary
              focus:border-primary-container focus:ring-1
              focus:ring-primary-container focus:outline-none
              transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-sm font-medium text-primary">
              Email
            </label>

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="alex@gmail.com"
              required
              className="w-full h-12 px-4 rounded-xl border
              border-slate-200 bg-white text-primary
              focus:border-primary-container focus:ring-1
              focus:ring-primary-container focus:outline-none
              transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col space-y-2">
            <PasswordInput
              label="Password"
              name="pw"
              value={form.pw}
              show={showPassword}
              onChange={handleChange}
              toggle={() => setShowPassword(!showPassword)}
              placeholder="Create a password"
            />

            <span className="text-xs text-outline">
              At least 8 characters, including letters and numbers
            </span>

            {/* Password Strength Indicator */}
            <div className="mt-2 flex flex-col gap-2">

              {/* Three Strength Bars */}
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    className={`h-1.5 rounded-full transition-colors
                    duration-300 ${getBarColor(index)}`}
                  />
                ))}
              </div>

              {/* Strength Label */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-outline">
                  Kekuatan Kata Sandi
                </span>

                <span
                  className={`text-xs font-semibold ${getStrengthColor()}`}
                >
                  {strength.label}
                </span>
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <PasswordInput
            label="Confirm Password"
            name="pw2"
            value={form.pw2}
            show={showConfirmPassword}
            onChange={handleChange}
            toggle={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            placeholder="Confirm your password"
          />

          {/* Password Match Indicator */}
          {form.pw2 && (
            <p className={`text-xs font-medium ${
              form.pw === form.pw2
                ? 'text-emerald-600'
                : 'text-red-600'
            }`}>
              {form.pw === form.pw2
                ? '✓ Passwords match'
                : '✕ Passwords do not match'}
            </p>
          )}

          {/* Privacy Notice */}
          <div className="flex items-start gap-3 pt-1">
            <input
              id="privacy-consent"
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => {
                setPrivacyConsent(e.target.checked)
                setError('')
              }}
              required
              className="w-4 h-4 mt-0.5 rounded accent-primary
              cursor-pointer"
            />

            <div className="text-xs text-secondary leading-relaxed">
              <label htmlFor="privacy-consent" className="cursor-pointer">
                I agree to the{' '}
              </label>
              <button
                ref={privacyTriggerRef}
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="font-semibold text-primary-container underline"
              >
                Privacy Notice
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p
              role="alert"
              className="text-sm text-red-600 bg-red-50
              border border-red-100 rounded-lg p-3"
            >
              {error}
            </p>
          )}

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="w-full h-12 rounded-xl bg-primary-container
              hover:bg-primary text-white font-semibold
              transition-colors shadow-sm focus:outline-none
              focus:ring-2 focus:ring-primary-container
              focus:ring-offset-2 disabled:cursor-not-allowed
              disabled:opacity-70"
            >
              {submitting ? (
                <span role="status" className="inline-flex items-center justify-center gap-2">
                  <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                  Creating account...
                </span>
              ) : 'Create Account'}
            </button>
          </div>

        </form>
      </div>

      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center
          bg-slate-950/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPrivacyOpen(false)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-title"
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto
            rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="privacy-title" className="text-xl font-bold text-primary">
                  Privacy Notice
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  Berikut informasi tentang data yang digunakan saat kamu
                  mendaftar di CyberSense.
                </p>
              </div>
              <button
                ref={privacyCloseRef}
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Tutup Privacy Notice"
                className="rounded-lg p-2 text-secondary transition-colors
                hover:bg-slate-100 hover:text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-secondary">
              <li>
                <strong className="text-primary">Data yang dikumpulkan:</strong>{' '}
                nama, alamat email, dan kata sandi yang kamu masukkan saat
                membuat akun.
              </li>
              <li>
                <strong className="text-primary">Penggunaan data:</strong>{' '}
                informasi tersebut digunakan untuk membuat akun dan mendukung
                proses masuk ke aplikasi.
              </li>
              <li>
                <strong className="text-primary">Penyimpanan:</strong> data
                akun dikirim ke server CyberSense untuk membuat akun. Kata
                sandi disimpan dalam bentuk hash, bukan sebagai teks biasa.
              </li>
              <li>
                <strong className="text-primary">Verifikasi email:</strong>{' '}
                kode OTP dikirim ke alamat Gmail yang kamu daftarkan untuk
                memastikan akses ke alamat tersebut.
              </li>
              <li>
                <strong className="text-primary">Saran keamanan:</strong>{' '}
                gunakan kata sandi yang unik dan jangan membagikan perangkat
                atau profil browser dengan orang lain jika data akun masih
                tersimpan.
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="mt-7 w-full rounded-xl bg-primary-container px-4 py-3
              font-semibold text-white transition-colors hover:bg-primary
              focus:outline-none focus:ring-2 focus:ring-primary-container
              focus:ring-offset-2"
            >
              Mengerti
            </button>
          </section>
        </div>
      )}

      {/* Footer Information */}
     
    </AuthLayout>
  )
}
