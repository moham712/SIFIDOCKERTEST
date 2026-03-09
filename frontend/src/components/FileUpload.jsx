/**
 * FileUpload — drag-and-drop / click-to-upload file input.
 *
 * Props:
 *   label       — field label
 *   accept      — MIME types (e.g. ".pdf,.jpg,.png")
 *   hint        — helper text below the dropzone
 *   file        — currently selected File object (controlled)
 *   onFileChange(file)  — callback when file is selected
 *   error       — validation error string
 */

import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'

export default function FileUpload({
  label,
  accept = '.pdf,.jpg,.jpeg,.png',
  hint,
  file,
  onFileChange,
  error,
  required = false,
}) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) onFileChange?.(droppedFile)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-charcoal-400 mb-1.5">
          {label}
        </label>
      )}

      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={() => setIsDragging(false)}
        className={`
          relative flex flex-col items-center justify-center gap-2
          rounded-lg border-2 border-dashed py-6 px-4 cursor-pointer
          transition-all duration-200
          ${isDragging
            ? 'border-primary-500 bg-primary-50'
            : error
              ? 'border-red-400 bg-red-50'
              : 'border-charcoal-100 bg-white hover:border-primary-300 hover:bg-primary-50/30'
          }
        `}
      >
        {/* Upload icon */}
        <Upload size={32} strokeWidth={1.5} className="text-primary-400" />

        {file ? (
          <span className="text-sm text-charcoal-500 font-medium truncate max-w-full">
            {file.name}
          </span>
        ) : (
          <span className="text-sm text-charcoal-300">
            Upload certificates or CV (PDF/JPG)
          </span>
        )}

        {hint && !file && (
          <span className="text-xs text-charcoal-200">{hint}</span>
        )}

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          required={required && !file}
          onChange={(e) => onFileChange?.(e.target.files[0])}
          className="hidden"
        />
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-red-500">{error}</p>
      )}
    </div>
  )
}
