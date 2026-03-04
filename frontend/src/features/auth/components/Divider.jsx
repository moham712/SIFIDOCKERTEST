/** "or" divider line used between form and OAuth buttons. */
export default function Divider() {
  return (
    <div className="flex items-center gap-4 my-6">
      <span className="flex-1 h-px bg-charcoal-100" />
      <span className="text-xs text-charcoal-200 uppercase tracking-widest select-none">or</span>
      <span className="flex-1 h-px bg-charcoal-100" />
    </div>
  )
}
