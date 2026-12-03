import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import AuthLayout from '../../layouts/AuthLayout'
import {
  resendOtp as resendOtpRequest,
  verifyEmail as verifyEmailRequest
} from '../../features/authentication/authService'

function getCooldownSeconds() {
  const expiresAt = Number(sessionStorage.getItem('cs_otp_resend_after') || 0)
  return Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000))
}

export default function VerifyEmailPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const email = location.state?.email || sessionStorage.getItem('cs_pending_email') || ''
  const [otp, setOtp] = useState('')
  const [cooldownSeconds, setCooldownSeconds] = useState(getCooldownSeconds)
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const updateCooldown = () => setCooldownSeconds(getCooldownSeconds())
    updateCooldown()
    const timer = window.setInterval(updateCooldown, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const submitVerification = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsVerifying(true)
    try {
      await verifyEmailRequest(email, otp)
      navigate('/login', {
        replace: true,
        state: { emailVerified: true, email }
      })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsVerifying(false)
    }
  }

  const resendCode = async () => {
    setError('')
    setSuccess('')
    setIsResending(true)
    try {
      await resendOtpRequest(email)
      setOtp('')
      setSuccess('A new verification code was sent to your email.')
      setCooldownSeconds(getCooldownSeconds())
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsResending(false)
    }
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 shadow-xl">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-container text-white">
          <ShieldCheck />
        </div>
        <h1 className="text-2xl font-bold text-primary">Verify your email</h1>
        <p className="mt-2 text-sm text-secondary">
          Enter the 6-digit code sent to{' '}
          <strong className="break-all text-primary">{email || 'your Gmail address'}</strong>.
        </p>

        {!email && (
          <p role="alert" className="mt-5 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600">
            Verification email is unavailable. Please register again.
          </p>
        )}

        <form onSubmit={submitVerification} className="mt-7 space-y-5">
          <label htmlFor="otp" className="block text-sm font-medium text-primary">
            6-digit verification code
            <input
              id="otp"
              name="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              value={otp}
              onChange={(event) => {
                setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))
                setError('')
              }}
              required
              disabled={!email || isVerifying || isResending}
              placeholder="000000"
              className="mt-2 h-12 w-full rounded-lg border border-outline-variant bg-surface-lowest px-4 text-center text-lg tracking-[0.4em] text-primary focus:ring-2 focus:ring-primary"
            />
          </label>

          {error && <p role="alert" className="text-sm text-error">{error}</p>}
          {success && <p role="status" className="text-sm text-emerald-700">{success}</p>}

          <button
            type="submit"
            disabled={!email || otp.length !== 6 || isVerifying || isResending}
            className="h-11 w-full rounded-lg bg-primary font-semibold text-white hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isVerifying ? 'Verifying...' : 'Verify Email'}
          </button>
        </form>

        <button
          type="button"
          onClick={resendCode}
          disabled={!email || cooldownSeconds > 0 || isVerifying || isResending}
          className="mt-4 w-full text-sm font-semibold text-primary-container hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
        >
          {isResending
            ? 'Sending...'
            : cooldownSeconds > 0
              ? `Resend code in ${cooldownSeconds}s`
              : 'Resend OTP'}
        </button>

        <p className="mt-6 text-center text-sm text-secondary">
          Return to <Link className="font-semibold text-primary" to="/login">Log in</Link>
        </p>
      </div>
    </AuthLayout>
  )
}
