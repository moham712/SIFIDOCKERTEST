import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { useGoogleLogin } from '@react-oauth/google'
import FormInput from '../../../components/FormInput'
import FormTextarea from '../../../components/FormTextarea'
import Button from '../../../components/Button'
import GoogleIcon from '../components/GoogleIcon'
import ErrorAlert from '../components/ErrorAlert'
import Divider from '../components/Divider'
import ProfileUpload from '../components/ProfileUpload'

export default function AmateurForm({ onSwitchToExpert }) {
  const navigate = useNavigate()
  const { register, googleLogin } = useAuth()

  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [profilePreview, setProfilePreview] = useState(null)

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    bio: '',
    profilePic: null,
  })

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleProfilePic = (file) => {
    setForm((p) => ({ ...p, profilePic: file }))
    setProfilePreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  setFormError('')
  const { username, email, password } = form
  if (!username || !email || !password) {
    setFormError('Please fill in all required fields.')
    return
  }
  setIsLoading(true)
  try {
    await register(username, email, password, form.profilePic)
    navigate('/verify-pending', { state: { email } }) // ← changed from /home
  } catch (err) {
    setFormError(err.message || 'Registration failed.')
  } finally {
    setIsLoading(false)
  }
}

  const handleGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log('Google token response:', tokenResponse) // ← debug
      try {
        const { isNew } = await googleLogin(tokenResponse.access_token)
        if (isNew) {
          navigate('/complete-profile')
        } else {
          navigate('/home')
        }
      } catch (err) {
        setFormError('Google login failed. Please try again.')
      }
    },
    onError: (err) => {
      console.log('Google error:', err) // ← debug
      setFormError('Google signup failed. Please try again.')
    }
  })

  return (
    <>
      <div className="mb-6 lg:mb-8">
        <h1 className="font-display text-2xl lg:text-[28px] font-bold text-charcoal-500 mb-2 leading-tight">
          <span className="hidden lg:inline">Create Account</span>
          <span className="lg:hidden">Join as Contributor</span>
        </h1>
        <p className="text-charcoal-300 text-sm leading-relaxed">
          <span className="hidden lg:inline">Sign up to explore and document our shared history.</span>
          <span className="lg:hidden">Preserve and share the richness of our heritage with the community.</span>
        </p>
      </div>

      <div className="hidden lg:flex justify-center mb-8">
        <ProfileUpload preview={profilePreview} onFileSelect={handleProfilePic} />
      </div>

      {formError && <ErrorAlert message={formError} />}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="lg:hidden grid grid-cols-2 gap-3">
          <FormInput
            label="First Name"
            placeholder="First name"
            value={form.username.split(' ')[0] || ''}
            onChange={(e) => {
              const last = form.username.split(' ').slice(1).join(' ')
              setForm((p) => ({ ...p, username: `${e.target.value}${last ? ' ' + last : ''}` }))
            }}
            required
          />
          <FormInput
            label="Last Name"
            placeholder="Last name"
            value={form.username.split(' ').slice(1).join(' ')}
            onChange={(e) => {
              const first = form.username.split(' ')[0] || ''
              setForm((p) => ({ ...p, username: `${first} ${e.target.value}`.trim() }))
            }}
          />
        </div>

        <div className="hidden lg:block">
          <FormInput
            label="Username"
            placeholder="e.g. HeritageExplorer"
            value={form.username}
            onChange={update('username')}
            required
          />
        </div>

        <FormInput
          label="Email Address"
          type="email"
          placeholder="name@example.com"
          value={form.email}
          onChange={update('email')}
          required
        />

        <FormInput
          label="Password"
          type="password"
          placeholder="Create a password"
          value={form.password}
          onChange={update('password')}
          required
        />

        <FormTextarea
          label="Biography"
          placeholder="Tell us about your interest in heritage..."
          value={form.bio}
          onChange={update('bio')}
          maxLength={130}
          rows={3}
        />

        <Button type="submit" isLoading={isLoading}>
          Join as Amateur
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-charcoal-300">
        Already have an account?{' '}
        <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold transition-colors">
          Login
        </Link>
      </p>

      <Divider />

      <Button variant="google" onClick={() => handleGoogle()}>
        <GoogleIcon />
        Continue with Google
      </Button>

      <div className="lg:hidden mt-6 text-center text-sm text-charcoal-300">
        <p>
          Are you an academic or historian?{' '}
          <button
            type="button"
            onClick={onSwitchToExpert}
            className="text-primary-500 hover:text-primary-600 font-semibold transition-colors cursor-pointer"
          >
            Apply as Expert
          </button>
        </p>
      </div>

      <div className="h-8" />
    </>
  )
}