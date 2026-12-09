import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LoaderCircle, ShieldCheck } from 'lucide-react'
import AuthLayout from '../../layouts/AuthLayout'
import { useAuth } from '../../contexts/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const emailVerified = location.state?.emailVerified
  const submit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return

    submittingRef.current = true
    setSubmitting(true)
    setError('')
    try {
      const user = await login(email, password)
      const defaultDestination = user.role === 'admin' ? '/admin/overview' : '/dashboard'
      const requestedDestination = location.state?.from
      navigate(
        requestedDestination && (user.role !== 'admin' || requestedDestination.startsWith('/admin'))
          ? requestedDestination
          : defaultDestination,
        { replace: true }
      )
    } catch (error) {
      setError(error.message)
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }
  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-100 shadow-xl p-8">
        <div className="w-12 h-12 rounded-xl bg-primary-container text-white flex items-center justify-center mb-5"><ShieldCheck /></div>
        <h1 className="text-2xl font-bold text-primary">Welcome back</h1>
        <p className="text-sm text-secondary mt-1">Sign in to continue to CyberSense.</p>
        {emailVerified && (
          <p role="status" className="mt-4 rounded-lg border border-emerald-100 bg-emerald-50 p-3 text-sm text-emerald-700">
            Email verified successfully. You can now log in.
          </p>
        )}
        <form className="mt-7 space-y-5" onSubmit={submit}>
          <label className="block text-sm font-medium text-primary">Email address<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="you@example.com" className="mt-2 w-full h-11 px-3 rounded-lg border border-outline-variant bg-surface-lowest focus:ring-2 focus:ring-primary"/></label>
          <label className="block text-sm font-medium text-primary">Password<div className="mt-2 relative"><input value={password} onChange={(e) => setPassword(e.target.value)} type={show ? 'text' : 'password'} required placeholder="Enter your password" className="w-full h-11 pl-3 pr-10 rounded-lg border border-outline-variant bg-surface-lowest focus:ring-2 focus:ring-primary"/><button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3 text-secondary">{show ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
          {error && <p role="alert" className="text-sm text-error">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="w-full h-11 rounded-lg bg-primary text-white font-semibold hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <span role="status" className="inline-flex items-center justify-center gap-2">
                <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                Logging in...
              </span>
            ) : 'Log In'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-secondary">Don’t have an account? <Link className="text-primary font-semibold" to="/signup">Create account</Link></p>
      </div>
    </AuthLayout>
  )
}
