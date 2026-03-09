/** Inline error alert for auth forms. */
import { AlertCircle } from 'lucide-react'

export default function ErrorAlert({ message }) {
  return (
    <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <AlertCircle size={16} strokeWidth={2} className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  )
}
