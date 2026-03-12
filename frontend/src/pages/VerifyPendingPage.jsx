import { useLocation, Link } from 'react-router-dom'

export default function VerifyPendingPage() {
  const { state } = useLocation()
  const email = state?.email || 'your email'

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3]">
      <div className="text-center max-w-md px-6 py-12 bg-white rounded-2xl shadow-sm border border-charcoal-100">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h1 className="font-display text-2xl font-bold text-charcoal-500 mb-3">
          Check your email
        </h1>
        <p className="text-charcoal-300 text-sm leading-relaxed mb-2">
          We sent a verification link to:
        </p>
        <p className="text-primary-500 font-semibold text-sm mb-6">{email}</p>
        <p className="text-charcoal-300 text-xs leading-relaxed mb-8">
          Click the link in the email to activate your account. 
          Once verified, you can log in normally.
        </p>

        <Link
          to="/login"
          className="text-sm font-semibold text-primary-500 hover:text-primary-600 transition-colors"
        >
          Back to Login
        </Link>
      </div>
    </div>
  )
}