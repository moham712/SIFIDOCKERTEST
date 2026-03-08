import { useState } from "react";
import {
  Compass,
  MessageCircle,
  Share2,
  Bookmark,
  Star,
  Search,
  MoreHorizontal,
  Shield,
  ShieldCheck,
  MapPin,
} from "lucide-react";

/* ─────────────────────────────────────────────
 * FolkTiePost Component
 * ───────────────────────────────────────────── */

export default function FolkTiePost({
  authorName = "Heritage Explorer",
  authorAvatar = "",
  timestamp = "Just now",
  authorHandle = '',
  location = "",
  isExpert = false,
  isMonumentInDanger = false,
  category = "Architecture",
  title = "",
  description = "",
  imageUrl = "",
  reactionCount = 0,
  commentCount = 0,
  annotationCount = 0,
}) {
  const [reacted, setReacted] = useState(false);
  const [reactions, setReactions] = useState(reactionCount);
  const [saved, setSaved] = useState(false);

  function handleReaction() {
    setReacted((prev) => !prev);
    setReactions((prev) => (reacted ? prev - 1 : prev + 1));
  }

  function handleSave() {
    setSaved((prev) => !prev);
  }

  return (
    <article className="bg-white rounded-2xl shadow-sm shadow-charcoal-500/5 border border-charcoal-100/60 overflow-hidden">
{/* ── Header ── */}
{/* ── Header ── */}
<div className="px-5 pt-4 pb-3">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">

      {/* Avatar */}
      {authorAvatar ? (
        <img
          src={authorAvatar}
          alt={authorName}
          className="w-11 h-11 rounded-full object-cover"
        />
      ) : (
        <div className="w-11 h-11 rounded-full bg-[#F5E6D8] flex items-center justify-center">
          <span className="text-sm font-bold text-[#C4845A]">
            {authorName.charAt(0).toUpperCase()}
          </span>
        </div>
      )}

      {/* Author info */}
      <div className="flex flex-col gap-0.5">

        {/* Row 1 — name + timestamp */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-charcoal-500">
            {authorName}
          </span>
          <span className="text-xs text-charcoal-300">{timestamp}</span>
        </div>

        {/* Row 2 — expert badge */}
        {isExpert && (
          <div className="flex items-center gap-1">
            <ShieldCheck size={13} strokeWidth={2} className="text-[#0D7A5F]" />
            <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#0D7A5F]">
              Verified Heritage Scholar
            </span>
          </div>
        )}

      </div>
    </div>

    {/* More options */}
    <button
      className="p-1.5 rounded-full hover:bg-charcoal-50 transition-colors text-charcoal-300 hover:text-charcoal-400"
      aria-label="More options"
    >
      <MoreHorizontal size={20} strokeWidth={1.8} />
    </button>
  </div>

  {/* ── Monument in Danger Alert ── */}
  {isMonumentInDanger && (
    <div className="mt-3 flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary-50 border border-primary-200">
      <span className="text-base leading-none">⚠️</span>
      <span className="text-xs font-bold tracking-wide uppercase text-primary-600">
        Monument in Danger
      </span>
    </div>
  )}

  {/* ── Category + Location row ── */}
  <div className="mt-3 flex items-center gap-3">
    <span className="inline-block px-3 py-1 rounded-full bg-olive-50 border border-olive-200 text-[11px] font-semibold tracking-wide uppercase text-olive-600">
      {category}
    </span>
    {location && (
      <div className="flex items-center gap-1 text-charcoal-300">
        <MapPin size={12} strokeWidth={2} />
        <span className="text-xs">{location}</span>
      </div>
    )}
  </div>
</div>
      {/* ── Content ── */}
      <div className="px-5 pb-3">
        {title && (
          <h2 className="font-display text-lg font-bold text-charcoal-500 leading-snug">
            {title}
          </h2>
        )}
        {description && (
          <p className="mt-1.5 text-sm text-charcoal-300 leading-relaxed line-clamp-3">
            {description}
          </p>
        )}
      </div>

      {/* ── Image ── */}
      {imageUrl && (
        <div className="relative mx-5 mb-4 rounded-xl overflow-hidden">
          <img
            src={imageUrl}
            alt={title || "Heritage post"}
            className="w-full h-64 object-cover"
          />
          {/* Dark gradient overlay — bottom-left annotation badge */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
          {annotationCount > 0 && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
              <Search size={16} strokeWidth={2} />
              <span className="text-xs font-medium">
                {annotationCount} Interactive Annotation
                {annotationCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── Action Bar ── */}
      <div className="px-5 pb-4 pt-1 flex items-center justify-between">
        {/* Left actions */}
        <div className="flex items-center gap-1">
          {/* Compass / Boussole reaction */}
          <button
            onClick={handleReaction}
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
              reacted
                ? "bg-primary-50 text-primary-500"
                : "text-charcoal-300 hover:bg-charcoal-50 hover:text-charcoal-400"
            }`}
            aria-label={reacted ? "Remove reaction" : "React with compass"}
          >
            <Compass
              size={20}
              strokeWidth={1.6}
              className={`transition-transform duration-200 ${
                reacted
                  ? "scale-110 fill-primary-500/20"
                  : "group-hover:scale-105"
              }`}
            />
            <span className="text-sm font-medium tabular-nums">
              {reactions}
            </span>
          </button>

          {/* Comment */}
          <button
            className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-charcoal-300 hover:bg-charcoal-50 hover:text-charcoal-400 transition-colors"
            aria-label="Comments"
          >
            <MessageCircle size={20} strokeWidth={1.6} />
            <span className="text-sm font-medium tabular-nums">
              {commentCount}
            </span>
          </button>

          {/* Share */}
          <button
            className="p-2 rounded-full text-charcoal-300 hover:bg-charcoal-50 hover:text-charcoal-400 transition-colors"
            aria-label="Share"
          >
            <Share2 size={20} strokeWidth={1.6} />
          </button>
        </div>

        {/* Right — Bookmark */}
        <button
          onClick={handleSave}
          className={`p-2 rounded-full transition-all duration-200 ${
            saved
              ? "text-primary-500 bg-primary-50"
              : "text-charcoal-300 hover:bg-charcoal-50 hover:text-charcoal-400"
          }`}
          aria-label={saved ? "Unsave" : "Save"}
        >
          <Bookmark
            size={20}
            strokeWidth={1.6}
            className={`transition-transform duration-200 ${saved ? "scale-110 fill-primary-500" : ""}`}
          />
        </button>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────
 * USAGE EXAMPLE:
 * ─────────────────────────────────────────────
 *
 * import FolkTiePost from './components/FolkTiePost'
 *
 * const posts = [
 *   {
 *     authorName: 'Sarah Heritage',
 *     authorAvatar: '/avatars/sarah.jpg',
 *     timestamp: '2 hours ago',
 *     isExpert: true,
 *     isMonumentInDanger: false,
 *     category: 'Architecture',
 *     title: 'The Hidden Mosaics of Djemila',
 *     description:
 *       'Exploring the intricate Roman mosaics preserved in the ancient city of Djemila, a UNESCO World Heritage site in Algeria.',
 *     imageUrl: '/images/monuments/monument1.jpg',
 *     reactionCount: 42,
 *     commentCount: 12,
 *     annotationCount: 3,
 *   },
 *   {
 *     authorName: 'Ahmed Benali',
 *     authorAvatar: '/avatars/ahmed.jpg',
 *     timestamp: '5 hours ago',
 *     isExpert: false,
 *     isMonumentInDanger: true,
 *     category: 'Archaeology',
 *     title: 'Tipasa Ruins Under Threat',
 *     description:
 *       'The coastal erosion near Tipasa is accelerating. Several Roman columns have already fallen into the sea.',
 *     imageUrl: '/images/monuments/monument3.jpg',
 *     reactionCount: 128,
 *     commentCount: 34,
 *     annotationCount: 5,
 *   },
 * ]
 *
 * function Feed() {
 *   return (
 *     <div className="max-w-xl mx-auto flex flex-col gap-6 py-8 px-4">
 *       {posts.map((post, i) => (
 *         <FolkTiePost key={i} {...post} />
 *       ))}
 *     </div>
 *   )
 * }
 *
 * ───────────────────────────────────────────── */
