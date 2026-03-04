/**
 * FormSelect — styled dropdown select matching heritage design system.
 *
 * Props:
 *   label, value, onChange, options, placeholder, error, required
 *   options — array of { value, label } objects
 */

export default function FormSelect({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  error,
  required = false,
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-charcoal-400 mb-1.5">
          {label}
        </label>
      )}

      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full px-4 py-3 rounded-lg text-sm appearance-none
            border transition-all duration-200 bg-white
            focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500
            ${!value ? 'text-charcoal-200' : 'text-charcoal-500'}
            ${error
              ? 'border-red-400 bg-red-50'
              : 'border-charcoal-100 hover:border-charcoal-200'
            }
          `}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Chevron */}
        <svg
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-300"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>

      {error && (
        <p className="mt-1.5 text-xs text-red-500">{error}</p>
      )}
    </div>
  )
}
