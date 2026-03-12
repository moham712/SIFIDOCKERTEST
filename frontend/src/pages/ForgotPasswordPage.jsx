import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import FormInput from '../components/FormInput'
import Button from '../components/Button'
import ErrorAlert from '../features/auth/components/ErrorAlert'
import OtpInput from '../features/auth/components/OtpInput'
import { api } from '../api'

import logoIcon from '../assets/images/logo.svg'
import logoText from '../assets/images/logo-text.svg'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState('')

  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // ← Auto redirect to login after password reset
  useEffect(() => {
    if (step === 4) {
      const timer = setTimeout(() => navigate('/login'), 3000)
      return () => clearTimeout(timer)
    }
  }, [step, navigate])

  // Step 1 — Send OTP to email
  const handleStep1Submit = async () => {
    setFormError('')
    if (!email.trim()) {
      setFormError('Please enter your email address.')
      return
    }
    setIsLoading(true)
    try {
      await api.post('/forgot-password/', { email })
      setStep(2)
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to send code. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Step 2 — Verify OTP
  const handleStep2Submit = async () => {
    setFormError('')
    if (otp.length !== 6) {
      setFormError('Please enter the complete 6-digit verification code.')
      return
    }
    setIsLoading(true)
    try {
      await api.post('/verify-reset-otp/', { email, otp })
      setStep(3)
    } catch (err) {
      setFormError(err.response?.data?.message || 'Invalid or expired code.')
    } finally {
      setIsLoading(false)
    }
  }

  // Step 3 — Reset password
  const handleStep3Submit = async () => {
    setFormError('')
    if (!newPassword.trim() || !confirmPassword.trim()) {
      setFormError('Please fill in both password fields.')
      return
    }
    if (newPassword !== confirmPassword) {
      setFormError('Passwords do not match.')
      return
    }
    if (newPassword.length < 8) {
      setFormError('Password must be at least 8 characters long.')
      return
    }
    setIsLoading(true)
    try {
      await api.post('/reset-password/', { email, otp, new_password: newPassword })
      setStep(4)
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to reset password.')
    } finally {
      setIsLoading(false)
    }
  }

  // Step 1 — Resend OTP
  const handleResend = async () => {
    setFormError('')
    setIsLoading(true)
    try {
      await api.post('/forgot-password/', { email })
      setOtp('')
    } catch (err) {
      setFormError('Failed to resend code.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEnterSubmit = (e, submitHandler) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submitHandler()
    }
  }

  const StepIndicator = () => {
    if (step === 4) return null
    return (
      <div className="mb-6">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((index) => (
            <span
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === step
                  ? 'w-7 bg-primary-500'
                  : index < step
                    ? 'w-3 bg-primary-500/70'
                    : 'w-3 bg-charcoal-100'
              }`}
            />
          ))}
          <span className="ml-1 text-[11px] tracking-wide text-charcoal-200">Step {step} of 3</span>
        </div>
      </div>
    )
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div onKeyDown={(e) => handleEnterSubmit(e, handleStep1Submit)}>
            <StepIndicator />
            <div className="mb-6 lg:mb-7">
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal-500 mb-2">
                Forgot your password?
              </h1>
              <p className="text-charcoal-300 text-sm leading-relaxed">
                Enter your email address and we'll send you a verification code.
              </p>
            </div>
            {formError && <ErrorAlert message={formError} />}
            <div className="space-y-5">
              <FormInput
                label="Email address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button onClick={handleStep1Submit} isLoading={isLoading}>
                Send verification code
              </Button>
              <p className="text-center text-sm text-charcoal-300">
                Remember your password?{' '}
                <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
                  Login
                </Link>
              </p>
            </div>
          </div>
        )

      case 2:
        return (
          <div onKeyDown={(e) => handleEnterSubmit(e, handleStep2Submit)}>
            <StepIndicator />
            <div className="mb-6 lg:mb-7">
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal-500 mb-2">
                Check your inbox
              </h1>
              <p className="text-charcoal-300 text-sm leading-relaxed">
                We sent a 6-digit code to <strong>{email}</strong>. Enter it below to continue.
              </p>
            </div>
            {formError && <ErrorAlert message={formError} />}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-charcoal-500 mb-3">
                  Verification code
                </label>
                <OtpInput value={otp} onChange={setOtp} />
              </div>
              <Button onClick={handleStep2Submit} isLoading={isLoading}>
                Verify code
              </Button>
              <p className="text-center text-sm text-charcoal-300">
                Didn't receive it?{' '}
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-primary-500 hover:text-primary-600 font-semibold transition-colors"
                >
                  Resend code
                </button>
              </p>
            </div>
          </div>
        )

      case 3:
        return (
          <div onKeyDown={(e) => handleEnterSubmit(e, handleStep3Submit)}>
            <StepIndicator />
            <div className="mb-6 lg:mb-7">
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-charcoal-500 mb-2">
                Create new password
              </h1>
              <p className="text-charcoal-300 text-sm leading-relaxed">
                Your new password must be at least 8 characters.
              </p>
            </div>
            {formError && <ErrorAlert message={formError} />}
            <div className="space-y-5">
              <FormInput
                label="New Password"
                type="password"
                placeholder="Enter your new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <FormInput
                label="Confirm Password"
                type="password"
                placeholder="Confirm your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <Button onClick={handleStep3Submit} isLoading={isLoading}>
                Reset password
              </Button>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="text-center min-h-[360px] flex flex-col items-center justify-center">
            <div className="w-[74px] h-[74px] rounded-full border-2 border-primary-500/25 bg-primary-500/10 flex items-center justify-center mb-6">
              <CheckCircle size={38} className="text-primary-500" />
            </div>
            <h1 className="font-display text-2xl text-charcoal-500 mb-4">Password reset!</h1>
            <p className="text-charcoal-300 text-sm mb-2">
              Your password has been successfully updated.
            </p>
            {/* ← countdown message */}
            <p className="text-charcoal-200 text-xs mb-8">
              Redirecting to login in 3 seconds...
            </p>
            <Button onClick={() => navigate('/login')}>Back to login</Button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <header className="flex items-center justify-between px-6 py-5 lg:px-12 lg:py-8">
        <div className="flex items-center gap-2">
          <img src={logoIcon} alt="Folktie" className="w-10 h-10 lg:w-12 lg:h-12" />
          <img src={logoText} alt="Folktie" className="h-6 lg:h-7" />
        </div>
        <div className="hidden lg:flex items-center gap-1 text-sm">
          <span className="text-charcoal-300">Remember your password?</span>
          <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
            Back to login
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 pb-10 lg:px-12">
        <div className="w-full max-w-[420px] rounded-2xl border border-charcoal-100 bg-white px-5 py-6 lg:px-6 lg:py-7 shadow-[0_16px_40px_rgba(42,42,42,0.06)]">
          {renderStepContent()}
          <div className="mt-8 text-center text-xs text-charcoal-200">
            <p>&copy; {new Date().getFullYear()} Folktie. All rights reserved.</p>
          </div>
        </div>
      </main>
    </div>
  )
}