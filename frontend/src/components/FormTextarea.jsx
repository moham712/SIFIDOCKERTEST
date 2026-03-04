/**
 * FormTextarea — multi-line text input with optional character counter.
 *
 * Props:
 *   label, placeholder, value, onChange, error,
 *   maxLength  — enables a "X / maxLength" counter
 *   rows       — visible rows (default 4)
 */

export default function FormTextarea({
  label,
  placeholder,
  value,
  onChange,
  error,
  maxLength,
  rows = 4,
  required = false,
}) {
  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-sm font-medium text-charcoal-400">
            {label}
          </label>
          {maxLength && (
            <span className="text-xs text-charcoal-200">
              {value?.length || 0} / {maxLength}
            </span>
          )}
        </div>
      )}

      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        maxLength={maxLength}
        required={required}
        className={`
          w-full px-4 py-3 rounded-lg text-sm resize-none
          border transition-all duration-200
          placeholder:text-charcoal-200
          focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
          ${error
            ? 'border-red-400 bg-red-50'
            : 'border-charcoal-100 bg-white hover:border-charcoal-200'
          }
        `}
      />

      {error && (
        <p className="mt-1.5 text-xs text-red-500">{error}</p>
      )}
    </div>
  )
}
