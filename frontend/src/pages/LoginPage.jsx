import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useGoogleLogin } from '@react-oauth/google'
import FormInput from '../components/FormInput'
import Button from '../components/Button'
import AuthHeroPanel from '../features/auth/components/AuthHeroPanel'
import GoogleIcon from '../features/auth/components/GoogleIcon'
import ErrorAlert from '../features/auth/components/ErrorAlert'
import Divider from '../features/auth/components/Divider'

import logoIcon from '../assets/images/logo.svg'
import logoText from '../assets/images/logo-text.svg'
import loginHero from '../assets/images/login.jpg'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, googleLogin, isLoading } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    if (!email || !password) {
      setFormError('Please fill in all fields.')
      return
    }
    try {
      await login(email, password)
      navigate('/home')
    } catch (err) {
      setFormError(err.message || 'Login failed. Please try again.')
    }
  }

  const handleGoogle = useGoogleLogin({
  onSuccess: async (tokenResponse) => {
  try {
    const { isNew } = await googleLogin(tokenResponse.access_token)
    if (isNew) {
      navigate('/complete-profile')  // new user → complete profile
    } else {
      navigate('/home')              // existing user → go home
    }
  } catch (err) {
    setFormError('Google login failed. Please try again.')
  }
},
    onError: () => setFormError('Google login failed. Please try again.')
  })

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-cream-50">
      <AuthHeroPanel
        imageSrc={loginHero}
        heading="Preserve the stories etched in stone."
        subtext="Join a community dedicated to documenting and protecting Algeria's rich architectural legacy."
      />

      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-6 py-5 lg:px-12 lg:py-8">
          <div className="lg:hidden flex items-center gap-2">
            <img src={logoIcon} alt="Folktie" className="w-10 h-10" />
            <img src={logoText} alt="Folktie" className="h-6" />
          </div>
          <div className="ml-auto flex items-center gap-1 text-sm">
            <span className="text-charcoal-300">New here?</span>
            <Link to="/signup" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
              Create an account
            </Link>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-6 pb-10 lg:px-12">
          <div className="w-full max-w-[420px]">
            <div className="hidden lg:flex items-center gap-3 mb-10">
              <img src={logoIcon} alt="Folktie" className="w-14 h-14" />
              <img src={logoText} alt="Folktie" className="h-8" />
            </div>

            <h2 className="font-display text-2xl lg:text-3xl font-bold text-charcoal-500 mb-2">
              Welcome back
            </h2>
            <p className="text-charcoal-300 text-sm mb-8">
              Enter your details to access your heritage collection.
            </p>

            {formError && <ErrorAlert message={formError} />}

            <form onSubmit={handleSubmit} className="space-y-5">
              <FormInput
                label="Email address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <FormInput
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <div className="flex justify-end -mt-1">
                <Link to="/forgot-password" className="text-xs font-medium text-primary-500 hover:text-primary-600 transition-colors">
                  Forgot password?
                </Link>
              </div>
              <Button type="submit" isLoading={isLoading}>
                Log in
              </Button>
            </form>

            <Divider />

            <Button variant="google" onClick={() => handleGoogle()}>
              <GoogleIcon />
              Continue with Google
            </Button>

            <div className="mt-8 space-y-3 text-center text-xs text-charcoal-200">
              <p className="lg:hidden">
                Don't have an account?{' '}
                <Link to="/signup" className="text-primary-500 font-semibold hover:text-primary-600">
                  Sign up
                </Link>
              </p>
              <p>&copy; {new Date().getFullYear()} Folktie. All rights reserved.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}