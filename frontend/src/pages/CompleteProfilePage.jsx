import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import FormInput from '../components/FormInput'
import FormTextarea from '../components/FormTextarea'
import Button from '../components/Button'
import ErrorAlert from '../features/auth/components/ErrorAlert'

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
      await updateProfile({
        username: form.username,
        biography: form.biography,
      })
      navigate('/home')
    } catch (err) {
      setFormError(err.message || 'Failed to save profile.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 px-6">
      <div className="w-full max-w-[420px]">
        <h1 className="font-display text-2xl font-bold text-charcoal-500 mb-2">
          Complete your profile
        </h1>
        <p className="text-charcoal-300 text-sm mb-8">
          Just a few more details to get you started.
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

          <Button type="submit" isLoading={isLoading}>
            Save and Continue
          </Button>
        </form>
      </div>
    </div>
  )
}