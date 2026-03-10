import { useState, useRef, useEffect } from 'react'
import FormInput from '../../../components/FormInput'
import FormTextarea from '../../../components/FormTextarea'
import Button from '../../../components/Button'
import { X, Camera, Image, Plus } from 'lucide-react'
import { useAuth } from '../../../hooks/useAuth'
import { api } from '../../../api'

export default function EditExpertModal({ isOpen, onClose, user = {}, onSave }) {
  const backdropRef = useRef(null)

  const [form, setForm] = useState({
    username: user.username || '',
    email: user.email || '',
    portfolioUrl: user.portfolioUrl || '',
    bio: user.bio || '',
  })
  const [avatarPreview, setAvatarPreview] = useState(user.avatar || null)
  const [bannerPreview, setBannerPreview] = useState(user.banner || null)
  const [avatarFile, setAvatarFile] = useState(null)
  const [bannerFile, setBannerFile] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const avatarRef = useRef(null)
  const bannerRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setForm({
        username: user.username || '',
        email: user.email || '',
        portfolioUrl: user.portfolioUrl || '',
        bio: user.bio || '',
      })
      setAvatarPreview(user.avatar || null)
      setBannerPreview(user.banner || null)
      setAvatarFile(null)
      setBannerFile(null)
      setError('')
    }
  }, [isOpen, user])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleAvatarChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setAvatarFile(file)
      setAvatarPreview(URL.createObjectURL(file))
    }
  }

  const handleBannerChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setBannerFile(file)
      setBannerPreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      const data = new FormData()
      if (form.username) data.append('username', form.username)
      if (form.email) data.append('email', form.email)
      if (form.bio) data.append('biography', form.bio)
      if (form.portfolioUrl) data.append('portfolio_url', form.portfolioUrl)
      if (avatarFile) data.append('profile_picture', avatarFile)
      if (bannerFile) data.append('banner_picture', bannerFile)

      const res = await api.put('/update-profile/', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      localStorage.setItem('user', JSON.stringify(res.data.user))
      onSave?.({
        ...form,
        avatarFile,
        bannerFile,
        profile_picture: res.data.user.profile_picture,
        banner_picture: res.data.user.banner_picture,
      })
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      ref={backdropRef}
      onClick={(e) => { if (e.target === backdropRef.current) onClose() }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/45 backdrop-blur-sm p-4"
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto border border-sand-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand-200 bg-sand-50/60">
          <h2 className="font-display text-lg font-bold text-charcoal-600">Edit Professional Profile</h2>
          <button onClick={onClose} className="text-charcoal-400 hover:text-charcoal-600 transition-colors cursor-pointer">
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {error && (
            <div className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg">{error}</div>
          )}

          <div className="flex flex-col items-center">
            <div onClick={() => avatarRef.current?.click()} className="relative w-24 h-24 cursor-pointer group">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-primary-400 bg-cream-100">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-cream-200" />
                )}
              </div>
              <div className="absolute inset-0 rounded-full bg-charcoal-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera size={20} strokeWidth={2} className="text-white" />
              </div>
              <span className="absolute bottom-0 right-0 w-7 h-7 bg-primary-500 rounded-full flex items-center justify-center ring-2 ring-white">
                <Camera size={14} strokeWidth={2} className="text-white" />
              </span>
            </div>
            <button type="button" onClick={() => avatarRef.current?.click()} className="mt-2 text-sm text-charcoal-500 hover:text-primary-600 font-medium transition-colors cursor-pointer">
              Change Profile Photo
            </button>
            <input ref={avatarRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
          </div>

          <div>
            <label className="block text-sm font-medium text-charcoal-500 mb-1.5">Banner Image</label>
            <div onClick={() => bannerRef.current?.click()} className="relative w-full h-28 rounded-xl overflow-hidden border-2 border-dashed border-sand-300 hover:border-primary-300 bg-cream-100 cursor-pointer transition-colors group">
              {bannerPreview ? (
                <>
                  <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-sand-100/40 to-primary-900/20" />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-charcoal-300 gap-1">
                  <Image size={28} strokeWidth={1.5} />
                  <span className="text-xs">Click to upload banner</span>
                </div>
              )}
              <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-primary-500 text-white flex items-center justify-center ring-2 ring-white">
                <Plus size={14} strokeWidth={2} />
              </span>
              <div className="absolute inset-0 bg-primary-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-medium bg-charcoal-900/50 px-3 py-1 rounded-full">Change Banner</span>
              </div>
            </div>
            <input ref={bannerRef} type="file" accept="image/*" onChange={handleBannerChange} className="hidden" />
          </div>

          <FormInput label="Username" placeholder="Your username" value={form.username} onChange={update('username')} required />
          <FormInput label="Email Address" type="email" placeholder="name@example.com" value={form.email} onChange={update('email')} required />
          <FormInput label="Professional Portfolio Link" type="url" placeholder="https://yourportfolio.com" value={form.portfolioUrl} onChange={update('portfolioUrl')} />
          <FormTextarea label="Professional Biography" placeholder="Describe your expertise and professional background..." value={form.bio} onChange={update('bio')} maxLength={180} rows={3} />

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onClose} type="button" className="flex-1">Cancel</Button>
            <Button type="submit" isLoading={isLoading} className="flex-1">Save Changes</Button>
          </div>
        </form>
      </div>
    </div>
  )
}