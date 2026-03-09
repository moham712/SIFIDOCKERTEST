/**
 * ExpertsWidget — "Experts to Follow" right panel widget.
 * Displays a list of expert suggestions with avatar initials,
 * verified badge, handle, and follow button.
 */

import { UserCheck, ShieldCheck } from 'lucide-react'

export default function ExpertsWidget({ experts }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E6D3A3] p-5">
      <div className="flex items-center gap-2 mb-4">
        <UserCheck size={14} strokeWidth={2} className="text-[#B86A3C]" />
        <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#B86A3C]">
          Experts to Follow
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {experts.map((expert) => (
          <div key={expert.handle} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#E6D3A3] flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-[#B86A3C]">{expert.initial}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-[#2A2A2A] truncate">{expert.name}</span>
                <ShieldCheck size={12} strokeWidth={2} className="text-[#0D7A5F] flex-shrink-0" />
              </div>
              <span className="text-xs text-[#2A2A2A]/50">{expert.handle}</span>
            </div>
            <button className="px-3 py-1 rounded-full border border-[#B86A3C] text-[#B86A3C] text-xs font-semibold hover:bg-[#B86A3C] hover:text-white transition-colors flex-shrink-0">
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
