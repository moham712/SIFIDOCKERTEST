import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import Button from '../components/Button'
import ErrorAlert from '../features/auth/components/ErrorAlert'
import logoIcon from '../assets/images/logo.svg'
import logoText from '../assets/images/logo-text.svg'

export default function CompleteProfilePage() {
  const navigate = useNavigate()
  const { user, updateProfile } = useAuth()

  const [form, setForm] = useState({
    username: user?.username || '',
    biography: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState('')

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    if (!form.username) {
      setFormError('Username is required.')
      return
    }
    setIsLoading(true)
    try {
      // ← Convert to FormData so backend receives it correctly
      const formData = new FormData()
      formData.append('username', form.username)
      formData.append('biography', form.biography)

      await updateProfile(formData)
      navigate('/home')
    } catch (err) {
      setFormError(err.message || 'Failed to save profile.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col">

      {/* Header with logo */}
      <header className="flex items-center px-6 py-5 lg:px-12 lg:py-8">
        <div className="flex items-center gap-2">
          <img src={logoIcon} alt="Folktie" className="w-10 h-10 lg:w-12 lg:h-12" />
          <img src={logoText} alt="Folktie" className="h-6 lg:h-7" />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 pb-10">
        <div className="w-full max-w-[460px] bg-white rounded-2xl border border-[#E6D3A3] px-8 py-10 shadow-[0_16px_40px_rgba(42,42,42,0.06)]">

          {/* Top decorative bar */}
          <div className="h-1 w-full rounded-full mb-8" style={{background: 'linear-gradient(90deg, #B86A3C, #E6D3A3)'}} />

          <h1 className="font-display text-2xl lg:text-3xl font-bold text-[#2A2A2A] mb-2">
            Complete your profile
          </h1>
          <p className="text-[#2A2A2A]/55 text-sm mb-8 leading-relaxed">
            Just a few more details to get you started on Folktie.
          </p>

          {formError && <ErrorAlert message={formError} />}

          <form onSubmit={handleSubmit} className="space-y-5">
            <FormInput
              label="Username"
              placeholder="e.g. HeritageExplorer"
              value={form.username}
              onChange={update('username')}
              required
            />

            <FormTextarea
              label="Biography"
              placeholder="Tell us about your interest in heritage..."
              value={form.biography}
              onChange={update('biography')}
              maxLength={130}
              rows={3}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-6 bg-[#B86A3C] hover:bg-[#A55C30] disabled:opacity-60 text-white text-sm font-semibold rounded-xl transition-colors duration-200"
            >
              {isLoading ? 'Saving...' : 'Save and Continue'}
            </button>
          </form>

          {/* Skip option */}
          <p className="mt-5 text-center text-sm text-[#2A2A2A]/40">
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="hover:text-[#2A2A2A]/60 transition-colors"
            >
              Skip for now
            </button>
          </p>
        </div>
      </main>
    </div>
  )
}