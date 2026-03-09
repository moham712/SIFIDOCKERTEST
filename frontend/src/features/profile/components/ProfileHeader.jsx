/**
 * ProfileHeader — banner + avatar + name + stats + edit button.
 *
 * Works for both Amateur and Expert profiles.
 * Avatar overlaps the banner; name/username/bio/stats sit below.
 */

import { Check, Pencil } from 'lucide-react'

export default function ProfileHeader({
  user = {},
  stats = {},
  isExpert = false,
  onEditClick,
  statLabels = {},
}) {
  const {
    name = 'User Name',
    username = '@username',
    avatar = null,
    banner = null,
    bio = '',
    specialty = '',
  } = user

  const firstLabel = statLabels.first || (isExpert ? 'POSTS' : 'CONTRIBUTIONS')
  const firstValue = stats.contributions ?? stats.posts ?? 0

  return (
    <div className="w-full border-b border-[#E6D3A3] pb-5 sm:pb-6">
      {/* ── Banner ── */}
      <div className="relative w-full h-[160px] sm:h-[170px] overflow-hidden bg-[#E6D3A3]">
        {banner ? (
          <>
            <img
              src={banner}
              alt="Profile banner"
              className="w-full h-full object-cover"
            />
            {isExpert && (
              <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F3]/25 via-[#E6D3A3]/15 to-[#2A2A2A]/10" />
            )}
          </>
        ) : null}
      </div>

      {/* ── Avatar (overlaps banner) ── */}
      <div className="relative px-4 sm:px-6 -mt-12 sm:-mt-14">
        <div className="flex items-start gap-4 sm:gap-5">
          {/* Avatar circle */}
          <div className="shrink-0 pt-1">
            <div className={`
              w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 overflow-hidden
              border-[#FAF8F3] shadow-lg bg-[#FAF8F3]
            `}>
              {avatar ? (
                <img src={avatar} alt={name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-[#FAF8F3]" />
              )}
            </div>
          </div>

          {/* Name row — sits at bottom of avatar (below banner line) */}
          <div className="flex-1 min-w-0 pt-14 sm:pt-16">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2A2A2A] truncate leading-tight">
                    {name}
                  </h1>
                  {isExpert && (
                    <span className="w-5 h-5 bg-[#B86A3C] rounded-full flex items-center justify-center shrink-0">
                      <Check size={12} strokeWidth={3} className="text-white" />
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#2A2A2A]">{username}</p>
                {isExpert && specialty && (
                  <span className="inline-flex items-center gap-1.5 mt-1 text-xs font-semibold text-[#6F7C4A]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6F7C4A]" />
                    {specialty}
                  </span>
                )}
              </div>

              {/* Edit button */}
              <button
                onClick={onEditClick}
                className="shrink-0 mt-3 sm:mt-4 flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#B86A3C] text-sm font-medium text-[#B86A3C] hover:bg-[#E6D3A3]/20 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <Pencil size={14} strokeWidth={2} />
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Bio */}
        {bio && (
          <p className="mt-4 sm:ml-[120px] text-sm text-[#2A2A2A] leading-relaxed max-w-2xl">
            {bio}
          </p>
        )}

        {/* Stats */}
        <div className="mt-4 sm:ml-[120px] flex items-center gap-8 pb-2">
          <Stat value={firstValue} label={firstLabel} />
          <Stat value={stats.followers ?? 0} label="FOLLOWERS" />
          <Stat value={stats.following ?? 0} label="FOLLOWING" />
        </div>
      </div>
    </div>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <span className="block font-bold text-[#2A2A2A]">{value}</span>
      <span className="block text-[10px] font-semibold text-[#2A2A2A]/70 uppercase tracking-wider">{label}</span>
    </div>
  )
}
