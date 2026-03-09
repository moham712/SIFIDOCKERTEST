
import { useState } from "react";
import {
  Flame,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  ShieldCheck,
  MapPin,
  ScanSearch,
  ArrowUpRight,
} from "lucide-react";

export default function FolkTiePost({
  postId = '',
  authorName = "Heritage Explorer",
  authorHandle = '',
  authorAvatar = "",
  timestamp = "Just now",
  isExpert = false,
  isMonumentInDanger = false,
  category = "Heritage",
  location = "",
  title = "",
  description = "",
  imageUrl = "",
  reactionCount = 0,
  commentCount = 0,
  shareCount = 0,
  annotationCount = 0,
  onNavigate = () => {},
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
    <article
      className={`bg-[#FAF8F3] rounded-2xl overflow-hidden transition-all duration-200 ${
        isMonumentInDanger
          ? 'border-2 border-[#8B1A1A] ring-1 ring-[#8B1A1A]/20'
          : 'border border-[#E6D3A3]'
      }`}
    >
      {/* ── Header ── */}
      <div className="px-5 pt-4 pb-3">
        {/* Row 1 — Avatar + name + handle + timestamp + danger badge + more button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {/* Avatar */}
            {authorAvatar ? (
              <img
                src={authorAvatar}
                alt={authorName}
                className="w-11 h-11 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-[#E6D3A3] flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-[#B86A3C]">
                  {authorName.charAt(0).toUpperCase()}
                </span>
              </div>
            )}

            <div className="flex flex-col min-w-0 flex-1">
              {/* Name + handle + timestamp */}
              <div className="flex items-center gap-2">
                <span className={`text-sm text-[#2A2A2A] truncate max-w-[120px] ${isExpert ? 'font-extrabold' : 'font-bold'}`}>
                  {authorName}
                </span>
                {authorHandle && (
                  <span className="text-xs text-[#2A2A2A]/50 truncate max-w-[100px]">
                    {authorHandle}
                  </span>
                )}
                <span className="text-xs text-[#2A2A2A]/50">{timestamp}</span>
              </div>

              {/* Verified Expert badge */}
              {isExpert && (
                <div className="flex items-center gap-1 mt-0.5">
                  <ShieldCheck size={13} strokeWidth={2} className="text-[#0D7A5F]" />
                  <span className="text-[10px] font-extrabold tracking-widest uppercase text-[#0D7A5F]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Verified Expert
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right side — Monument in Danger badge + More button */}
          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
            {isMonumentInDanger && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#8B1A1A] text-white text-[9px] font-extrabold tracking-widest uppercase whitespace-nowrap">
                Monument in Danger
              </span>
            )}
            
          </div>
 

        </div>

        {/* Row 3 — Category badge + location */}
        <div className="mt-3 flex items-center gap-3">
          <span className="inline-block px-3 py-1 rounded-full border border-[#6F7C4A] bg-[#FAF8F3] text-[11px] font-semibold tracking-wide uppercase text-[#6F7C4A]">
            {category}
          </span>
          {location && (
            <div className="flex items-center gap-1 text-[#2A2A2A]/50">
              <MapPin size={12} strokeWidth={2} />
              <span className="text-xs">{location}</span>
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="px-5 pb-3">
        {title && (
          <h2
            className="text-xl font-bold text-[#2A2A2A] leading-snug cursor-pointer hover:underline hover:decoration-[#B86A3C]"
            style={{ fontFamily: "'Playfair Display', serif" }}
            onClick={() => onNavigate(postId)}
          >
            {title}
          </h2>
        )}
        {description && (
          <p className="mt-1.5 text-sm text-[#2A2A2A]/60 leading-relaxed line-clamp-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            {description}
          </p>
        )}
      </div>

      {/* ── Image ── */}
      {imageUrl && (
        <div className="relative mx-4 mb-4 h-64 rounded-xl overflow-hidden">
          <img
            src={imageUrl}
            alt={title || "Heritage post"}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
          {annotationCount > 0 && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
              <ScanSearch size={14} strokeWidth={2} />
              <span className="text-xs font-medium">
                {annotationCount} Interactive Annotation{annotationCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
        </div>
      )}

      {/* ── Action Bar ── */}
      <div className="px-5 pb-4 pt-1 flex items-center justify-between">
        {/* Left actions */}
        <div className="flex items-center gap-1">
          {/* Flame reaction */}
          <button
            onClick={handleReaction}
            className="flex items-center gap-1.5 px-2 py-1.5 transition-all duration-200"
            aria-label="React"
          >
            <Flame
              size={20}
              strokeWidth={1.6}
              className={`transition-transform duration-200 ${
                reacted
                  ? "text-[#B86A3C] scale-110"
                  : "text-[#2A2A2A]/40 hover:text-[#2A2A2A]/60"
              }`}
            />
            <span className={`text-sm font-medium tabular-nums ${
              reacted ? "text-[#B86A3C]" : "text-[#2A2A2A]/40"
            }`}>
              {reactions}
            </span>
          </button>

          {/* Comment */}
          <button
            className="flex items-center gap-1.5 px-2 py-1.5 text-[#2A2A2A]/40 hover:text-[#2A2A2A]/60 transition-colors"
            aria-label="Comments"
          >
            <MessageCircle size={20} strokeWidth={1.6} />
            <span className="text-sm font-medium tabular-nums">
              {commentCount}
            </span>
          </button>

          {/* Share */}
          <button
            className="flex items-center gap-1.5 px-2 py-1.5 text-[#2A2A2A]/40 hover:text-[#2A2A2A]/60 transition-colors"
            aria-label="Share"
          >
            <Share2 size={20} strokeWidth={1.6} />
            <span className="text-sm font-medium tabular-nums">
              {shareCount}
            </span>
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Bookmark */}
          <button
            onClick={handleSave}
            className="p-2 transition-all duration-200"
            aria-label="Save post"
          >
            <Bookmark
              size={20}
              strokeWidth={1.6}
              className={`transition-transform duration-200 ${
                saved
                  ? "text-[#2A2A2A] fill-[#2A2A2A] scale-110"
                  : "text-[#2A2A2A]/40 hover:text-[#2A2A2A]/60"
              }`}
            />
          </button>

          {/* View full post */}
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
    </article>
  );
}

/* ─────────────────────────────────────────────
 * USAGE EXAMPLES
 * ─────────────────────────────────────────────
 *
 * import FolkTiePost from './components/FolkTiePost'
 *
 * // ── Example 1: Standard User Post ──
 * <FolkTiePost
 *   postId="post-001"
 *   authorName="Yasmine Kader"
 *   authorHandle="@yasmine_k"
 *   authorAvatar="/avatars/yasmine.jpg"
 *   timestamp="3 hours ago"
 *   isExpert={false}
 *   isMonumentInDanger={false}
 *   category="Urban Heritage"
 *   location="Algiers, Algeria"
 *   title="The Casbah of Algiers: A Living Heritage"
 *   description="Walking through the narrow streets of the Casbah, you can still feel centuries of history in every stone. The Ottoman-era architecture blends with everyday life in ways few places on earth can match."
 *   imageUrl="/images/monuments/casbah-algiers.jpg"
 *   reactionCount={74}
 *   commentCount={18}
 *   shareCount={9}
 *   annotationCount={0}
 *   onNavigate={(id) => console.log('Navigate to', id)}
 * />
 *
 * // ── Example 2: Expert + Monument in Danger ──
 * <FolkTiePost
 *   postId="post-002"
 *   authorName="Dr. Amine Mansouri"
 *   authorHandle="@mansouri_arch"
 *   authorAvatar="/avatars/mansouri.jpg"
 *   timestamp="1 day ago"
 *   isExpert={true}
 *   isMonumentInDanger={true}
 *   category="Ancient Civilization"
 *   location="Batna, Algeria"
 *   title="Ruins of Timgad: Urgent Conservation Needed"
 *   description="Recent seismic activity and uncontrolled vegetation growth are accelerating the deterioration of Timgad's Roman arches. Without immediate intervention, we risk losing irreplaceable 2nd-century structures."
 *   imageUrl="/images/monuments/timgad-ruins.jpg"
 *   reactionCount={213}
 *   commentCount={47}
 *   shareCount={31}
 *   annotationCount={3}
 *   onNavigate={(id) => console.log('Navigate to', id)}
 * />
 *
 * ───────────────────────────────────────────── */
