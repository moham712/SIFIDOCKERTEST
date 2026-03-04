/**
 * EditExpertModal — Expert profile editing modal.
 *
 * Fields:
 *   - Profile photo (centered, with camera icon)
 *   - Banner image (upload)
 *   - Username
 *   - Email Address
 *   - Professional Portfolio Link
 *   - Professional Biography (with character counter, max 180)
 */

import { useState, useRef, useEffect } from 'react'
import FormInput from '../../../components/FormInput'
import FormTextarea from '../../../components/FormTextarea'
import Button from '../../../components/Button'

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
    try {
      onSave?.({ ...form, avatarFile, bannerFile })
      onClose()
    } catch (err) {
      console.error(err)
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
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand-200 bg-sand-50/60">
          <h2 className="font-display text-lg font-bold text-charcoal-600">Edit Professional Profile</h2>
          <button
            onClick={onClose}
            className="text-charcoal-400 hover:text-charcoal-600 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">

          {/* Centered avatar upload */}
          <div className="flex flex-col items-center">
            <div
              onClick={() => avatarRef.current?.click()}
              className="relative w-24 h-24 cursor-pointer group"
            >
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-primary-400 bg-cream-100">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-cream-200" />
                )}
              </div>
              <div className="absolute inset-0 rounded-full bg-charcoal-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
                </svg>
              </div>
              <span className="absolute bottom-0 right-0 w-7 h-7 bg-primary-500 rounded-full flex items-center justify-center ring-2 ring-white">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
                </svg>
              </span>
            </div>
            <button
              type="button"
              onClick={() => avatarRef.current?.click()}
              className="mt-2 text-sm text-charcoal-500 hover:text-primary-600 font-medium transition-colors cursor-pointer"
            >
              Change Profile Photo
            </button>
            <input ref={avatarRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
          </div>

          {/* Banner upload */}
          <div>
            <label className="block text-sm font-medium text-charcoal-500 mb-1.5">Banner Image</label>
            <div
              onClick={() => bannerRef.current?.click()}
              className="relative w-full h-28 rounded-xl overflow-hidden border-2 border-dashed border-sand-300 hover:border-primary-300 bg-cream-100 cursor-pointer transition-colors group"
            >
              {bannerPreview ? (
                <>
                  <img src={bannerPreview} alt="Banner" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-b from-sand-100/40 to-primary-900/20" />
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-charcoal-300 gap-1">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                  </svg>
                  <span className="text-xs">Click to upload banner</span>
                </div>
              )}
              <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-primary-500 text-white flex items-center justify-center ring-2 ring-white">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-primary-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-medium bg-charcoal-900/50 px-3 py-1 rounded-full">Change Banner</span>
              </div>
            </div>
            <input ref={bannerRef} type="file" accept="image/*" onChange={handleBannerChange} className="hidden" />
          </div>

          {/* Text fields */}
          <FormInput
            label="Username"
            placeholder="Your username"
            value={form.username}
            onChange={update('username')}
            required
          />

          <FormInput
            label="Email Address"
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={update('email')}
            required
          />

          <FormInput
            label="Professional Portfolio Link"
            type="url"
            placeholder="https://yourportfolio.com"
            value={form.portfolioUrl}
            onChange={update('portfolioUrl')}
          />

          <FormTextarea
            label="Professional Biography"
            placeholder="Describe your expertise and professional background..."
            value={form.bio}
            onChange={update('bio')}
            maxLength={180}
            rows={3}
          />

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onClose} type="button" className="flex-1">
              Cancel
            </Button>
            <Button type="submit" isLoading={isLoading} className="flex-1">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
