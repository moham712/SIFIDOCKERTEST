/**
 * Circular profile-photo upload button.
 * Shows a camera icon by default, swaps to the selected image preview.
 */
import { useRef } from 'react'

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
          <CameraIcon />
        )}
        <div className="absolute inset-0 bg-charcoal-500/20 opacity-0 group-hover:opacity-100 rounded-full transition-opacity flex items-center justify-center">
          <CameraIcon />
        </div>
      </button>

      <span className="text-xs text-primary-500 font-medium uppercase tracking-wide">
        Upload Photo
      </span>

      <input ref={ref} type="file" accept="image/*" onChange={handleChange} className="hidden" />
    </div>
  )
}

function CameraIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-7 text-charcoal-300"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
    </svg>
  )
}
