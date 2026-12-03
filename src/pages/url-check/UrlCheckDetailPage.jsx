import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, RotateCw, ShieldAlert } from 'lucide-react'
import {
  createUrlCheck,
  getUrlCheckDetail
} from '../../services/urlCheckService'

function statusStyle(status) {
  if (status === 'MALICIOUS' || status === 'FAILED') {
    return 'border-red-200 bg-red-50 text-red-700'
  }

  if (status === 'PENDING_REVIEW') {
    return 'border-amber-200 bg-amber-50 text-amber-800'
  }

  if (status === 'INCONCLUSIVE') {
    return 'border-slate-200 bg-slate-50 text-slate-700'
  }

  if (status === 'NOT_LISTED') {
    return 'border-blue-200 bg-blue-50 text-blue-800'
  }

  return 'border-slate-200 bg-slate-50 text-slate-700'
}

// function statusDescription(check, result) {
//   if (check.status === 'FAILED') {
//     return result?.error_message || 'The PhishTank lookup could not be completed.'
//   }
//   if (check.risk_level === 'MALICIOUS') {
//     return 'PhishTank lists this URL as verified and valid phishing. Do not open it.'
//   }
//   if (check.risk_level === 'SUSPICIOUS') {
//     return 'This URL is listed by PhishTank, but its verification or validity is not conclusive. Use caution.'
//   }
//   if (check.risk_level === 'NOT_LISTED') {
//     return 'This URL was not found in the PhishTank database. This does not guarantee that it is safe.'
//   }
//   return 'The provider result is inconclusive. This check does not establish that the URL is safe.'
// }
function statusDescription(check, result) {
  if (check.status === 'FAILED') {
    return result?.error_message ||
      'The PhishTank lookup could not be completed.'
  }

  switch (check.risk_level) {
    case 'MALICIOUS':
      return 'PhishTank confirms this URL as valid phishing. Do not open it.'

    case 'NOT_LISTED':
      return 'This URL was not found in the PhishTank database. This does not guarantee that it is safe.'

    case 'PENDING_REVIEW':
      return 'This URL has been reported to PhishTank but is awaiting verification.'

    case 'INACTIVE':
    case 'INCONCLUSIVE':
      return 'PhishTank has a historical report for this URL, but it is not currently confirmed as valid phishing. This result does not guarantee that the URL is safe.'

    default:
      return 'The provider result is inconclusive. This check does not establish that the URL is safe.'
  }
}

function displayFlag(value) {
  if (value === true) return 'Yes'
  if (value === false) return 'No'
  return 'Not available'
}

export default function UrlCheckDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [check, setCheck] = useState(null)
  const [loadedId, setLoadedId] = useState(null)
  const [retrying, setRetrying] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getUrlCheckDetail(id)
      .then((data) => {
        if (active) {
          setCheck(data)
          setError('')
          setLoadedId(id)
        }
      })
      .catch((requestError) => {
        if (active) {
          setCheck(null)
          setError(requestError.message)
          setLoadedId(id)
        }
      })
    return () => { active = false }
  }, [id])

  const visibleCheck = loadedId === id ? check : null
  const loading = loadedId !== id

  const retry = async () => {
    if (!visibleCheck) return
    setError('')
    setRetrying(true)
    try {
      const nextCheck = await createUrlCheck(visibleCheck.url)
      navigate(`/url-check/${nextCheck.id}`)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setRetrying(false)
    }
  }

  if (loading) return <div className="py-12 text-center text-secondary">Loading URL check...</div>
  if (error && !visibleCheck) {
    return (
      <div className="py-12">
        <p role="alert" className="text-center text-error">{error}</p>
        <Link to="/history" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <ArrowLeft size={16} /> Back to History
        </Link>
      </div>
    )
  }
  if (!visibleCheck) return null

  const result = visibleCheck.results?.[0]
  const status = visibleCheck.risk_level || visibleCheck.status
  const checkedAt = visibleCheck.checked_at
    ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(visibleCheck.checked_at))
    : 'Not available'

  return (
    <div className="mx-auto max-w-3xl py-8 pb-16">
      <Link to="/history" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowLeft size={16} /> Back to History
      </Link>

      <header className="mb-6">
        <h1 className="text-2xl font-bold text-primary">URL Check Details</h1>
        <p className="mt-1 text-sm text-secondary">PhishTank lookup result and provider response.</p>
      </header>

      <section className={`rounded-xl border p-5 ${statusStyle(status)}`}>
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 shrink-0" size={21} />
          <div>
            <h2 className="font-bold">Overall Security Status: {status}</h2>
            <p className="mt-2 text-sm">{statusDescription(visibleCheck, result)}</p>
          </div>
        </div>
      </section>

      {error && <p role="alert" className="mt-4 text-sm text-error">{error}</p>}

      <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-primary">Checked URL</h2>
        <dl className="mt-4 space-y-4 text-sm">
          <div>
            <dt className="font-medium text-secondary">Original URL</dt>
            <dd className="mt-1 break-all text-primary">{visibleCheck.url}</dd>
          </div>
          <div>
            <dt className="font-medium text-secondary">Normalized URL</dt>
            <dd className="mt-1 break-all text-primary">{visibleCheck.normalized_url}</dd>
          </div>
          <div>
            <dt className="font-medium text-secondary">Checked at</dt>
            <dd className="mt-1 text-primary">{checkedAt}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-6 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-primary">Provider Result</h2>
        {result ? (
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div><dt className="font-medium text-secondary">Provider</dt><dd className="mt-1 text-primary">{result.api_name || result.provider || 'PhishTank'}</dd></div>
            <div><dt className="font-medium text-secondary">Provider status</dt><dd className="mt-1 text-primary">{result.provider_status || 'Not available'}</dd></div>
            <div><dt className="font-medium text-secondary">In PhishTank database</dt><dd className="mt-1 text-primary">{displayFlag(result.in_database)}</dd></div>
            <div><dt className="font-medium text-secondary">Verified</dt><dd className="mt-1 text-primary">{displayFlag(result.verified)}</dd></div>
            <div><dt className="font-medium text-secondary">Valid</dt><dd className="mt-1 text-primary">{displayFlag(result.valid)}</dd></div>
            <div><dt className="font-medium text-secondary">Phish ID</dt><dd className="mt-1 text-primary">{result.phish_id || 'Not available'}</dd></div>
            <div><dt className="font-medium text-secondary">Response time</dt><dd className="mt-1 text-primary">{result.response_time_ms == null ? 'Not available' : `${result.response_time_ms} ms`}</dd></div>
            {result.detail_url && (
              <div className="sm:col-span-2">
                <a href={result.detail_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary-container hover:underline">
                  Open PhishTank report <ExternalLink size={14} />
                </a>
              </div>
            )}
            {result.error_message && <div className="sm:col-span-2"><dt className="font-medium text-secondary">Provider error</dt><dd className="mt-1 text-error">{result.error_message}</dd></div>}
          </dl>
        ) : (
          <p className="mt-3 text-sm text-secondary">No provider result was saved for this check.</p>
        )}
      </section>

      {visibleCheck.status === 'FAILED' && (
        <button
          type="button"
          onClick={retry}
          disabled={retrying}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RotateCw size={16} /> {retrying ? 'Retrying...' : 'Try again'}
        </button>
      )}
    </div>
  )
}
