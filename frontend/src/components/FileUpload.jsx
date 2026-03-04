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
        <svg className="h-8 w-8 text-primary-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
        </svg>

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
