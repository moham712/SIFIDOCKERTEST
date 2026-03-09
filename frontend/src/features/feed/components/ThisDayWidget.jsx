/**
 * ThisDayWidget — "This Day in Heritage" right panel widget.
 * Displays a daily historical fact with terracotta left border accent.
 * Computes today's date internally.
 */

import { Compass } from 'lucide-react'

function formatTodayDate() {
  return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
}

export default function ThisDayWidget({ title, fact }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E6D3A3] p-5">
      <div className="flex items-center gap-2 mb-3">
        <Compass size={14} strokeWidth={2} className="text-[#B86A3C]" />
        <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#B86A3C]">
          This Day in Heritage
        </span>
      </div>
      <p className="text-xs text-[#2A2A2A]/50 mb-2">{formatTodayDate()}</p>
      <div className="border-l-2 border-[#B86A3C] pl-3">
        <h3
          className="font-bold text-[#2A2A2A] mb-1"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h3>
        <p className="text-sm text-[#2A2A2A]/60 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
          {fact}
        </p>
      </div>
    </div>
  )
}
