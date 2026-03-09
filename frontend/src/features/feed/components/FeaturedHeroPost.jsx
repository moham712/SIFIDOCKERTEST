/**
 * FeaturedHeroPost — Large editorial hero card for the feed.
 * Displays a cinematic image with gradient overlay, badges, title,
 * author info, and action counts. Same data shape as FolkTiePost
 * but rendered as an editorial card with image overlay.
 */

import { useState } from 'react'
import { MapPin, Flame, MessageCircle, Share2, Bookmark, ArrowUpRight } from 'lucide-react'

export default function FeaturedHeroPost({
  postId = '',
  authorName = '',
  authorHandle = '',
  timestamp = '',
  isMonumentInDanger = false,
  category = '',
  location = '',
  title = '',
  imageUrl = '',
  reactionCount = 0,
  commentCount = 0,
  shareCount = 0,
  onNavigate = () => {},
}) {
  const [reacted, setReacted] = useState(false)
  const [reactions, setReactions] = useState(reactionCount)
  const [saved, setSaved] = useState(false)

  return (
    <div
      className="rounded-2xl overflow-hidden group mb-2 border border-[#E6D3A3] bg-[#FAF8F3]"
    >
      <div className="relative">
        {/* Image */}
        <div className="h-72 lg:h-96 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

        {/* FEATURED badge */}
        <span className="absolute top-4 left-4 bg-[#B86A3C] text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full">
          Featured
        </span>

        {/* MONUMENT IN DANGER badge */}
        {isMonumentInDanger && (
          <span className="absolute top-4 right-4 bg-[#8B1A1A] text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full">
            Monument in Danger
          </span>
        )}

        {/* Bottom content over gradient */}
        <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">

        {/* Category badge — always visible */}
        <span className="inline-block px-3 py-1 rounded-full border border-[#6F7C4A] bg-[#6F7C4A]/20 text-[11px] font-semibold tracking-wide uppercase text-white mb-2">
          {category}
        </span>

        {/* Location — desktop only */}
        {location && (
          <div className="hidden lg:flex items-center gap-1 text-white/80 mb-2">
            <MapPin size={12} strokeWidth={2} />
            <span className="text-xs">{location}</span>
          </div>
        )}

        {/* Title — always visible, smaller on mobile */}
        <h2
          className="text-xl lg:text-2xl font-bold text-white leading-snug mb-3 line-clamp-2"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>

        {/* Author row — desktop only */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#E6D3A3] flex items-center justify-center flex-shrink-0">
            <span className="text-[10px] font-bold text-[#B86A3C]">
              {authorName.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-sm font-semibold text-white">{authorName}</span>
          <span className="text-xs text-white/70">{authorHandle}</span>
          <span className="text-xs text-white/70">{timestamp}</span>
        </div>

        </div>
      </div>

      <div className="px-4 pb-4 pt-3 flex items-center justify-between bg-[#FAF8F3]">

        {/* Left actions */}
        <div className="flex items-center gap-1">

          <button
            onClick={() => { setReacted(p => !p); setReactions(p => reacted ? p - 1 : p + 1) }}
            className="flex items-center gap-1.5 px-2 py-1.5 transition-all duration-200"
            aria-label="React"
          >
            <Flame
              size={20}
              strokeWidth={1.6}
              className={`transition-transform duration-200 ${
                reacted ? 'text-[#B86A3C] fill-[#B86A3C] scale-110' : 'text-[#2A2A2A]/40'
              }`}
            />
            <span className={`text-sm font-medium tabular-nums ${
              reacted ? 'text-[#B86A3C]' : 'text-[#2A2A2A]/40'
            }`}>
              {reactions}
            </span>
          </button>

          <button
            className="flex items-center gap-1.5 px-2 py-1.5 text-[#2A2A2A]/40"
            aria-label="Comments"
          >
            <MessageCircle size={20} strokeWidth={1.6} />
            <span className="text-sm font-medium tabular-nums">{commentCount}</span>
          </button>

          <button
            className="flex items-center gap-1.5 px-2 py-1.5 text-[#2A2A2A]/40"
            aria-label="Share"
          >
            <Share2 size={20} strokeWidth={1.6} />
            <span className="text-sm font-medium tabular-nums">{shareCount}</span>
          </button>

        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">

          <button
            onClick={() => setSaved(p => !p)}
            className="p-2 transition-all duration-200"
            aria-label="Save post"
          >
            <Bookmark
              size={20}
              strokeWidth={1.6}
              className={`transition-transform duration-200 ${
                saved ? 'text-[#2A2A2A] fill-[#2A2A2A] scale-110' : 'text-[#2A2A2A]/40'
              }`}
            />
          </button>

          <button
            onClick={() => onNavigate(postId)}
            className="p-2 text-[#2A2A2A]/40 hover:text-[#B86A3C] hover:scale-105 transition-all duration-200"
            aria-label="View full post"
            title="View full post"
          >
            <ArrowUpRight size={20} strokeWidth={1.6} />
          </button>

        </div>

      </div>
    </div>
  )
}
