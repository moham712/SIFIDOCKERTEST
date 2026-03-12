import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { useGoogleLogin } from '@react-oauth/google'
import FormInput from '../../../components/FormInput'
import FormTextarea from '../../../components/FormTextarea'
import FormSelect from '../../../components/FormSelect'
import FileUpload from '../../../components/FileUpload'
import Button from '../../../components/Button'
import GoogleIcon from '../components/GoogleIcon'
import ErrorAlert from '../components/ErrorAlert'
import Divider from '../components/Divider'
import ProfileUpload from '../components/ProfileUpload'
import { EXPERTISE_OPTIONS } from '../constants'

export default function ExpertForm() {
  const navigate = useNavigate()
  const { register, googleLogin } = useAuth()

  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [profilePreview, setProfilePreview] = useState(null)

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    specialty: '',
    bio: '',
    certificate: null,
    profilePic: null,
    agreeTerms: false,
  })

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e?.target?.value ?? e }))

  const handleProfilePic = (file) => {
    setForm((p) => ({ ...p, profilePic: file }))
    setProfilePreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    const { username, email, password, specialty, agreeTerms } = form
    if (!username || !email || !password || !specialty) {
      setFormError('Please fill in all required fields.')
      return
    }
    if (!agreeTerms) {
      setFormError('You must agree to the terms to register as an expert.')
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
    onError: () => setFormError('Google signup failed. Please try again.')
  })

  return (
    <>
      <div className="mb-6 lg:mb-8">
        <h1 className="font-display text-2xl lg:text-[28px] font-bold text-charcoal-500 mb-2 leading-tight">
          <span className="hidden lg:inline">Expert Registration</span>
          <span className="lg:hidden">Join our community of Experts</span>
        </h1>
        <p className="text-charcoal-300 text-sm leading-relaxed">
          <span className="hidden lg:inline">Create your professional profile to contribute verified content.</span>
          <span className="lg:hidden">Help us preserve and celebrate Algerian culture and history for future generations.</span>
        </p>
      </div>

      <div className="hidden lg:flex justify-center mb-8">
        <ProfileUpload preview={profilePreview} onFileSelect={handleProfilePic} />
      </div>

      {formError && <ErrorAlert message={formError} />}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="lg:hidden">
          <FormInput
            label="Full Name"
            placeholder="Enter your full name"
            value={form.username}
            onChange={update('username')}
            required
          />
        </div>

        <div className="hidden lg:block">
          <FormInput
            label="Username"
            placeholder="e.g. arch_karim"
            value={form.username}
            onChange={update('username')}
            required
          />
        </div>

        <FormInput
          label="Email Address"
          type="email"
          placeholder="karim@example.com"
          value={form.email}
          onChange={update('email')}
          required
        />

        <FormInput
          label="Password"
          type="password"
          placeholder="Create a secure password"
          value={form.password}
          onChange={update('password')}
          required
        />

        <FormSelect
          label={<><span className="hidden lg:inline">Spécialité</span><span className="lg:hidden">Expertise Specialty</span></>}
          placeholder="Select your expertise"
          value={form.specialty}
          onChange={update('specialty')}
          options={EXPERTISE_OPTIONS}
          required
        />

        <FormTextarea
          label={<><span className="hidden lg:inline">Biography</span><span className="lg:hidden">Professional Bio</span></>}
          placeholder="Briefly describe your professional background..."
          value={form.bio}
          onChange={update('bio')}
          maxLength={130}
          rows={3}
        />

        <FileUpload
          label={<><span className="hidden lg:inline">Verification Certificate</span><span className="lg:hidden">Professional Credentials</span></>}
          accept=".pdf,.jpg,.jpeg,.png"
          hint="Maximum file size: 10MB"
          file={form.certificate}
          onFileChange={(file) => setForm((p) => ({ ...p, certificate: file }))}
        />

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.agreeTerms}
            onChange={(e) => setForm((p) => ({ ...p, agreeTerms: e.target.checked }))}
            className="mt-0.5 h-4 w-4 rounded border-charcoal-200 text-primary-500 focus:ring-primary-500/30 accent-primary-500 cursor-pointer"
          />
          <span className="text-xs text-charcoal-300 leading-relaxed">
            I agree to the{' '}
            <Link to="/terms" className="text-primary-500 hover:text-primary-600 font-medium">Terms of Service</Link>
            {' '}and{' '}
            <Link to="/privacy" className="text-primary-500 hover:text-primary-600 font-medium">Privacy Policy</Link>
            {' '}regarding expert verification.
          </span>
        </label>

        <Button type="submit" isLoading={isLoading}>
          Register as Expert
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

      <div className="h-8" />
    </>
  )
}