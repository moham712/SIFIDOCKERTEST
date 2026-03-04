/**
 * Button — reusable button with heritage palette variants.
 *
 * Variants:
 *   primary  — filled copper   (main CTA)
 *   outline  — bordered copper
 *   google   — white card-style with icon
 *   ghost    — text-only
 */

export default function Button({
  children,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const base =
    'w-full py-3 px-5 rounded-lg font-semibold text-sm tracking-wide transition-all duration-200 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center gap-2'

  const variants = {
    primary:
      'bg-primary-500 text-white shadow-sm hover:bg-primary-600 active:bg-primary-700 disabled:opacity-50',
    outline:
      'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 active:bg-primary-100 disabled:opacity-40',
    google:
      'border border-charcoal-100 bg-white text-charcoal-500 hover:bg-cream-50 active:bg-cream-100 shadow-sm disabled:opacity-40',
    ghost:
      'text-primary-500 hover:bg-primary-50 active:bg-primary-100 disabled:opacity-40',
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12" cy="12" r="10"
              stroke="currentColor" strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Loading…</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}
