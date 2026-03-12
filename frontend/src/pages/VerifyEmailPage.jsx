import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { api } from '../api'

import logoIcon from '../assets/images/logo.svg'
import logoText from '../assets/images/logo-text.svg'

export default function VerifyEmailPage() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState('verifying')

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await api.get(`/verify-email/${token}/`)
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.user))
        setStatus('success')
        setTimeout(() => navigate('/home'), 3000)
      } catch (err) {
        setStatus('error')
      }
    }
    verify()
  }, [token])

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col">

      {/* Header with logo */}
      <header className="flex items-center px-6 py-5 lg:px-12 lg:py-8">
        <div className="flex items-center gap-2">
          <img src={logoIcon} alt="Folktie" className="w-10 h-10 lg:w-12 lg:h-12" />
          <img src={logoText} alt="Folktie" className="h-6 lg:h-7" />
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center px-6 pb-10 lg:px-12">
        <div className="w-full max-w-[520px] rounded-2xl border border-[#E6D3A3] bg-white px-8 py-12 lg:px-12 lg:py-16 shadow-[0_16px_40px_rgba(42,42,42,0.06)]">

          {/* Verifying */}
          {status === 'verifying' && (
            <div className="text-center">
              <div className="w-20 h-20 border-4 border-[#E6D3A3] border-t-[#B86A3C] rounded-full animate-spin mx-auto mb-8" />
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-[#2A2A2A] mb-4">
                Verifying your email...
              </h1>
              <p className="text-[#2A2A2A]/60 text-sm leading-relaxed">
                Please wait a moment while we confirm your email address.
              </p>
            </div>
          )}

          {/* Success */}
          {status === 'success' && (
            <div className="text-center">
              {/* Success icon */}
              <div className="w-24 h-24 rounded-full bg-[#E6D3A3] flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-[#B86A3C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h1 className="font-display text-3xl lg:text-4xl font-bold text-[#2A2A2A] mb-4">
                Email Verified!
              </h1>

              <p className="text-[#2A2A2A]/60 text-base leading-relaxed mb-3">
                Your account has been successfully activated.
              </p>

              <p className="text-[#2A2A2A]/60 text-base leading-relaxed mb-10">
                Welcome to the Folktie heritage community!
              </p>

              {/* Divider */}
              <div className="w-16 h-px bg-[#E6D3A3] mx-auto mb-8" />

              <p className="text-[#2A2A2A]/40 text-sm mb-6">
                Redirecting you to home in 3 seconds...
              </p>

              <button
                onClick={() => navigate('/home')}
                className="w-full py-3.5 px-6 bg-[#B86A3C] hover:bg-[#A55C30] text-white text-sm font-semibold rounded-xl transition-colors duration-200"
              >
                Go to Home Now
              </button>
            </div>
          )}

          {/* Error */}
          {status === 'error' && (
            <div className="text-center">
              {/* Error icon */}
              <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-8">
                <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>

              <h1 className="font-display text-3xl lg:text-4xl font-bold text-[#2A2A2A] mb-4">
                Link Expired
              </h1>

              <p className="text-[#2A2A2A]/60 text-base leading-relaxed mb-10">
                This verification link is invalid or has already been used.
                Please register again to get a new link.
              </p>

              {/* Divider */}
              <div className="w-16 h-px bg-[#E6D3A3] mx-auto mb-8" />

              <Link
                to="/signup"
                className="block w-full py-3.5 px-6 bg-[#B86A3C] hover:bg-[#A55C30] text-white text-sm font-semibold rounded-xl transition-colors duration-200 text-center"
              >
                Register Again
              </Link>

              <Link
                to="/login"
                className="block w-full mt-3 py-3.5 px-6 bg-transparent border border-[#E6D3A3] hover:bg-[#E6D3A3]/30 text-[#2A2A2A]/70 text-sm font-semibold rounded-xl transition-colors duration-200 text-center"
              >
                Back to Login
              </Link>
            </div>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center pb-6 text-xs text-[#2A2A2A]/30">
        &copy; {new Date().getFullYear()} Folktie. All rights reserved.
      </footer>

    </div>
  )
}