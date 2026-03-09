/**
 * HeritageStatsWidget — "This Week" heritage stats right panel widget.
 * Terracotta background card displaying weekly platform statistics.
 */

import { BarChart2 } from 'lucide-react'

export default function HeritageStatsWidget({ stats }) {
  return (
    <div className="bg-[#B86A3C] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <BarChart2 size={14} strokeWidth={2} className="text-white" />
        <span className="text-[10px] font-extrabold tracking-widest uppercase text-white/80">
          This Week
        </span>
      </div>
      <div className="flex justify-between">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p
              className="text-xl font-bold text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {stat.value}
            </p>
            <p className="text-[10px] uppercase tracking-wide text-white/60 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
