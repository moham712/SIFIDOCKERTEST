/**
 * Button — reusable button with heritage palette variants.
 *
 * Variants:
 *   primary  — filled copper   (main CTA)
 *   outline  — bordered copper
 *   google   — white card-style with icon
 *   ghost    — text-only
 */

import { Loader2 } from 'lucide-react'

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
          <Loader2 size={16} className="animate-spin" />
          <span>Loading…</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}
