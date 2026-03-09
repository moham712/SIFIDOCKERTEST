/**
 * Circular profile-photo upload button.
 * Shows a camera icon by default, swaps to the selected image preview.
 */
import { useRef } from 'react'
import { Camera } from 'lucide-react'

export default function ProfileUpload({ preview, onFileSelect }) {
  const ref = useRef(null)

  const handleChange = (e) => {
    const file = e.target.files[0]
    if (file) onFileSelect(file)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="relative w-20 h-20 rounded-full border-2 border-dashed border-primary-300 hover:border-primary-500 bg-cream-50 flex items-center justify-center transition-colors overflow-hidden group"
      >
        {preview ? (
          <img src={preview} alt="Profile" className="w-full h-full object-cover" />
        ) : (
          <Camera size={28} strokeWidth={1.5} className="text-charcoal-300" />
        )}
        <div className="absolute inset-0 bg-charcoal-500/20 opacity-0 group-hover:opacity-100 rounded-full transition-opacity flex items-center justify-center">
          <Camera size={28} strokeWidth={1.5} className="text-charcoal-300" />
        </div>
      </button>

      <span className="text-xs text-primary-500 font-medium uppercase tracking-wide">
        Upload Photo
      </span>

      <input ref={ref} type="file" accept="image/*" onChange={handleChange} className="hidden" />
    </div>
  )
}
